import React, { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthContext } from "./AuthApi";
// MOCK: Removed Cookies - not needed
// import Cookies from "js-cookie";
import { showToast } from "../ui/Toast";
// MOCK: Removed domain import
// import domain from "../backend/domain";
import { useLocation, useNavigate } from "react-router-dom";

// MOCK: Import mock data functions
import {
  getMockAppointments,
  getMockDoctorRequests,
  mockCreateRequest
} from "../data/mockData";

const BookingContext = React.createContext();

function BookingApi({ children }) {
  const { userInfos, getCsrfToken, isLogged } = useAuthContext();
  const [appointments, setAppointments] = useState(null);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(null);
  const [requestLoading, setRequestLoading] = useState(null);
  const [requests, setRequests] = useState(null);
  const [last, setLast] = useState(null);
  const [gettingRequests, setGettingRequests] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // MOCK: Get appointments now uses mock data
  const getAppointments = async () => {
    setLoading(true);
    try {
      const answer = await getMockAppointments(userInfos?.id);
      console.log(answer);
      setAppointments(answer.appointments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // MOCK: Make appointment now uses mock data
  const makeAppointment = async (doctorId) => {
    if (!isLogged) {
      navigate("/login", { replace: true, state: { from: location } });
      return;
    }
    setRequestLoading(true);
    try {
      const result = await mockCreateRequest(doctorId);
      
      if (result.status === 422) {
        showToast(
          "info",
          t("bookingF.notifications.title"),
          t("bookingF.notifications.exists")
        );
        return;
      }
      showToast(
        "success",
        t("bookingF.notifications.title"),
        t("bookingF.notifications.success")
      );
      navigate("/doctors");
    } catch (err) {
      console.error(err);
    } finally {
      setRequestLoading(false);
    }
  };

  // MOCK: Get doctor requests now uses mock data
  const getDoctorRequests = async (doctorId) => {
    setGettingRequests(true);
    try {
      const answer = await getMockDoctorRequests(doctorId);
      setRequests(answer.requests);
      setLast(answer.requests);
      console.log(answer);
      console.log("Last => ", last);
    } catch (err) {
      console.error(err);
    } finally {
      setGettingRequests(false);
    }
  };

  return (
    <BookingContext.Provider
      value={{
        getAppointments,
        appointments,
        loading,
        makeAppointment,
        requestLoading,
        getDoctorRequests,
        requests,
        gettingRequests,
        last,
        setLast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export const useBookingContext = () => useContext(BookingContext);
export default BookingApi;
