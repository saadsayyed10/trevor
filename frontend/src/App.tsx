import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import Kanban from "./pages/Kanban";
import Authentication from "./pages/Authentication";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/kanban" element={<Kanban />} />
        <Route path="/login" element={<Authentication />} />
      </Routes>
    </Router>
  );
};

export default App;
