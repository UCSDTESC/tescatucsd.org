import { lazy } from "react";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Page from "./components/Page";

// Each page is loaded only when a visitor opens it (lazy), so the first visit downloads one page, not five.
// To add a page: make its folder in src/pages/, add a line here, a <Route> below, and a link in src/data/links.ts.
const Home = lazy(() => import("./pages/Home/Home"));
const Board = lazy(() => import("./pages/Board/Board"));
const Events = lazy(() => import("./pages/Events/Events"));
const Organizations = lazy(() => import("./pages/Organizations/Organizations"));
const Funding = lazy(() => import("./pages/Funding/Funding"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

export default function App() {
  return (
    // `future` opts in to React Router v7's behavior now, which also silences its console warnings
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Page.tsx draws the nav bar and the footer around every page */}
        <Route element={<Page />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<Board />} />
          <Route path="/events" element={<Events />} />
          <Route path="/council-members" element={<Organizations />} />
          {/* the old Accomplishments page: each organization's results are now on the Organizations page */}
          <Route path="/accomplishments" element={<Navigate to="/council-members" replace />} />
          <Route path="/funding" element={<Funding />} />
          {/* /discord says "Opening Discord" and sends the visitor to the invite link */}
          <Route path="/discord" element={<NotFound discord />} />
          {/* any other address: the "page not found" screen */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
