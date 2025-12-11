import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Transport from "./pages/services/Transport";
import Equipment from "./pages/services/Equipment";
import Manpower from "./pages/services/Manpower";
import Logistics from "./pages/services/Logistics";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/transport" element={<Transport />} />
        <Route path="/services/equipment" element={<Equipment />} />
        <Route path="/services/manpower" element={<Manpower />} />
        <Route path="/services/logistics" element={<Logistics />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
