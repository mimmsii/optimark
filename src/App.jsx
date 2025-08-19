import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import PrivateServices from "./pages/PrivateServices/PrivateServices";
import CompanyServices from "./pages/CompanyServices/CompanyServices";
import Contact from "./pages/Contact/Contact";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/private-services" element={<PrivateServices />} />
        <Route path="/company-services" element={<CompanyServices />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
