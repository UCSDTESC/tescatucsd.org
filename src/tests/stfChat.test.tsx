// Checks the Student Travel Fund chat without calling its server: the server's answer is given by the test.
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import StfChat from "../components/StfChat/StfChat";
import { askServer, type Message } from "../components/StfChat/chatServer";

// The chat only shows when it has a server address, and the tests must not call a real server.
vi.mock("../components/StfChat/chatServer", async (importOriginal) => {
  const real = await importOriginal<typeof import("../components/StfChat/chatServer")>();
  return { ...real, CHAT_URL: "https://chat.test/exec", askServer: vi.fn() };
});

/** Draws the chat and opens its panel. */
function openChat() {
  render(<StfChat />);
  fireEvent.click(screen.getByRole("button", { name: "Ask the Student Travel Fund assistant" }));
}

/** Types a question and sends it. */
function ask(question: string) {
  fireEvent.change(screen.getByLabelText("Your question"), { target: { value: question } });
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
}

describe("the Student Travel Fund chat", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.mocked(askServer).mockReset();
  });

  it("shows the server's answer under the question", async () => {
    vi.mocked(askServer).mockResolvedValue({ role: "assistant", content: "Apply four weeks ahead." });
    openChat();
    ask("When do I apply?");
    expect(await screen.findByText("Apply four weeks ahead.")).toBeTruthy();
  });

  it("drops an answer and aborts the request when a new chat is started", async () => {
    // the server's answer arrives only when the test calls server.answer()
    const server: { answer?: (message: Message) => void; signal?: AbortSignal } = {};
    vi.mocked(askServer).mockImplementation((_history, signal) => {
      server.signal = signal;
      return new Promise((resolve) => {
        server.answer = resolve;
      });
    });
    openChat();
    ask("When do I apply?");
    expect(server.signal?.aborted).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(server.signal?.aborted).toBe(true);

    server.answer?.({ role: "assistant", content: "Apply four weeks ahead." });
    await Promise.resolve(); // let the chat handle the answer

    expect(screen.queryByText("Apply four weeks ahead.")).toBeNull();
    expect(screen.queryByText("When do I apply?")).toBeNull();
    // the chat is ready for a question again: it is not still waiting for the old answer
    expect(screen.queryByRole("img", { name: "The assistant is typing" })).toBeNull();
  });

  it("keeps each email button pre-filled with the question that triggered it", async () => {
    vi.mocked(askServer)
      .mockResolvedValueOnce({ role: "assistant", content: "Please email TESC about international travel.", needsHuman: true })
      .mockResolvedValueOnce({ role: "assistant", content: "Typical awards are $300 to $500." });

    openChat();
    ask("Can I travel to Canada?");
    expect(await screen.findByText("Please email TESC about international travel.")).toBeTruthy();

    ask("How much can I get?");
    expect(await screen.findByText("Typical awards are $300 to $500.")).toBeTruthy();

    const emailButton = screen.getByRole("link", { name: /Email contact@tescatucsd\.org/ });
    expect(decodeURIComponent(emailButton.getAttribute("href") ?? "")).toContain("Can I travel to Canada?");
    expect(decodeURIComponent(emailButton.getAttribute("href") ?? "")).not.toContain("How much can I get?");
  });

  it("closes on Escape from anywhere on the page and returns focus to the chat button", () => {
    openChat();
    expect(screen.getByRole("dialog", { name: "Student Travel Fund chat assistant" })).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Student Travel Fund chat assistant" })).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ask the Student Travel Fund assistant" }));
  });
});
