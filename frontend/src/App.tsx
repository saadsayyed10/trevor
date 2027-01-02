import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import Kanban from "./pages/Kanban";
import Authentication from "./pages/Authentication";
import SSOCallback from "./pages/SSOCallback";
import Layout from "./components/custom/Layout";
import Overview from "./pages/Overview";
import Projects from "./pages/Projects";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />

        <Route path="/login" element={<Authentication />} />
        <Route path="/sso-callback" element={<SSOCallback />} />

        <Route element={<Layout />}>
          <Route path="/workspace" element={<Overview />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/kanban" element={<Kanban />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
