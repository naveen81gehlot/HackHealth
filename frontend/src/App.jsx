import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Register from "./pages/Register";
import Login from "./pages/Login";
import SymptomCheck from "./pages/SymptomCheck";
import DoctorBooking from "./pages/DoctorBooking";
import DoctorDashboard from "./pages/DoctorDashboard";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/symptoms" element={<SymptomCheck />} />
          <Route path="/doctor-booking/:id" element={<DoctorBooking />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        </Route>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
