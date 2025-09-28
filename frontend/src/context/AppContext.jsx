import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [doctors, setDoctors] = useState([]);
  const [token, setToken] = useState(null);
  const [userData, setUserData] = useState(null);

  const currencySymbol = "$";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const getDoctorsData = async () => {
    try {
      console.log('Fetching doctors from:', backendUrl + "/api/doctor/list");
      const { data } = await axios.get(backendUrl + "/api/doctor/list");
      console.log('API Response:', data);
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        console.error('API Error:', data.message);
        toast(data.message);
      }
    } catch (error) {
      console.error('API Request Failed:', error);
      toast(error.message);
    }
  };

  const loadUserProfileData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/get-profile", {
        headers: { token },
      });
      if (data.success) {
        setUserData(data.userData);
      } else {
        toast(data.message);
      }
    } catch (error) {
      console.error(error);
      toast(error.message);
    }
  };

  // Initialize token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken && savedToken !== "undefined") {
      setToken(savedToken);
    }
  }, []);

  useEffect(() => {
    getDoctorsData();
  }, []);

  useEffect(() => {
    if (token) {
      loadUserProfileData();
    } else {
      setUserData(null);
    }
  }, [token]);

  const value = {
    doctors,
    getDoctorsData,
    currencySymbol,
    token,
    setToken,
    backendUrl,
    userData,
    setUserData,
    loadUserProfileData,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
