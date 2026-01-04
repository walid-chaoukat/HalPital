import React, { useContext, useState } from "react";
// MOCK: Removed domain import
// import domain from "../backend/domain";
import { useAuthContext } from "./AuthApi";
// MOCK: Removed unused import
// import { faL } from "@fortawesome/free-solid-svg-icons";

// MOCK: Import mock data functions
import {
  getMockDoctors,
  getMockSpecialties,
  getMockDoctorAppointments,
  getMockDoctorStats
} from "../data/mockData";

const DoctorContext = React.createContext();

function DoctorApi({ children }) {
  const { userInfos } = useAuthContext();
  const [origin, setOrigin] = useState();
  const [users, setUsers] = useState();
  const [loading, setLoading] = useState(true);
  const [specialties, setSpecialties] = useState(null);
  const [appointments, setAppointments] = useState(null);
  const [getLoading, setGetLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  const [recentRequests, setRecentRequests] = useState(null);
  const [upcomingAppointments, setUpcomingAppointments] = useState(null);

  // MOCK: Get specialties now uses mock data
  const getSpecialties = async () => {
    try {
      const answer = await getMockSpecialties();
      console.log(answer);
      setSpecialties(answer.specialties);
    } catch (err) {
      console.error(err);
    }
  };

  // MOCK: Get doctors now uses mock data
  const getDoctors = async () => {
    try {
      const answer = await getMockDoctors();
      setUsers(answer.users);
      setOrigin(answer.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // MOCK: Get doctor's appointments now uses mock data
  const getDoctorsAppointments = async () => {
    try {
      const answer = await getMockDoctorAppointments(userInfos?.id);
      console.log(answer);
      setAppointments(answer.appointments);
    } catch (err) {
      console.log(err);
    } finally {
      setGetLoading(false);
    }
  };

  // MOCK: Get stats - mock implementation
  const getStats = async () => {
    try {
      const answer = await getMockDoctorStats(userInfos?.id);
      setStats(answer.stats);
      setUpcomingAppointments(answer.upcomingAppointments);
      setRecentRequests(answer.recentRequests);
      console.log("Mock stats loaded", answer);
    } catch (err) {
      console.error(err);
    } finally {
      setStatsLoading(false);
    }
  };

  return (
    <DoctorContext.Provider
      value={{
        getDoctors,
        origin,
        users,
        setUsers,
        loading,
        getSpecialties,
        specialties,
        getDoctorsAppointments,
        appointments,
        getLoading,
        setAppointments,
        getStats,
        statsLoading,
        stats,
        recentRequests,
        upcomingAppointments,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
}

export const useDoctorContext = () => useContext(DoctorContext);
export default DoctorApi;
