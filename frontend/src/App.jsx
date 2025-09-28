import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Doctors from "./pages/Doctors.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import Login from "./pages/Login.jsx";
import Contact from "./pages/Contact.jsx";
import Appointments from "./pages/Appointments.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { AppContext } from "./context/AppContext.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const { token } = useContext(AppContext);
  const location = window.location.pathname;
  const isLoginPage = location === '/login';

  return (
    <div className="mx-4 sm:mx-[10%]">
      <ToastContainer />
      {!isLoginPage && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:speciality" element={<Doctors />} />
        <Route path="/" element={<Home />} />
        <Route path="/my-profile" element={token ? <MyProfile /> : <Login />} />
        <Route path="/my-appointments" element={token ? <MyAppointments /> : <Login />} />
        <Route path="/appointment/:docId" element={token ? <Appointments /> : <Login />} />
      </Routes>
      {!isLoginPage && <Footer />}
    </div>
  );
};

export default App;
