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

  it("drops an answer that arrives after a new chat was started", async () => {
    // the server's answer arrives only when the test calls server.answer()
    const server: { answer?: (message: Message) => void } = {};
    vi.mocked(askServer).mockReturnValue(
      new Promise((resolve) => {
        server.answer = resolve;
      }),
    );
    openChat();
    ask("When do I apply?");
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));

    server.answer?.({ role: "assistant", content: "Apply four weeks ahead." });
    await Promise.resolve(); // let the chat handle the answer

    expect(screen.queryByText("Apply four weeks ahead.")).toBeNull();
    expect(screen.queryByText("When do I apply?")).toBeNull();
    // the chat is ready for a question again: it is not still waiting for the old answer
    expect(screen.queryByRole("img", { name: "The assistant is typing" })).toBeNull();
  });
});
