import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import Kanban from "./pages/Kanban";
import Authentication from "./pages/Authentication";
import SSOCallback from "./pages/SSOCallback";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/login" element={<Authentication />} />
        <Route path="/sso-callback" element={<SSOCallback />} />
        <Route path="/kanban" element={<Kanban />} />
      </Routes>
    </Router>
  );
};

export default App;
