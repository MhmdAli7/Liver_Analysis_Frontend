import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RiskCalculator from "./pages/RiskCalculator";
import CTAnalysis from "./pages/CTAnalysis";
import History from "./pages/History";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/risk-calculator" element={<RiskCalculator />} />
          <Route path="/ct-analysis" element={<CTAnalysis />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
