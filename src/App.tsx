import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./pages/MainPage/Main";
import NotFound from "./pages/NotFound/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      {/* opt in to React Router v7's behavior now, which also silences its console warnings */}
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <Routes>
          {/* The site is one page. Each of these paths is the homepage with one section opened in place
              (see MainPage/useOpenSection.ts), so the old page addresses still work. */}
          <Route path="/" element={<Main />} />
          <Route path="/about-us" element={<Main />} />
          <Route path="/events" element={<Main />} />
          <Route path="/council-members" element={<Main />} />
          <Route path="/accomplishments" element={<Main />} />
          <Route path="/funding" element={<Main />} />

          {/* /discord says "Opening Discord" and sends the visitor to the invite link */}
          <Route path="/discord" element={<NotFound discord />} />
          {/* any other address: the "page not found" screen */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;