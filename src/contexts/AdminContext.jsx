import React, { useContext, useState } from "react";
// MOCK: Removed Cookies - not needed for mock
// import Cookies from "js-cookie";

const AdminContext = React.createContext();
// MOCK: Removed domain import
// import domain from "../backend/domain";
import { useAuthContext } from "./AuthApi";
// MOCK: Removed unused imports
// import { AArrowDown, Cookie } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { showToast } from "../ui/Toast";
import { t } from "i18next";

// MOCK: Import mock data functions
import {
  getMockRequests,
  getMockStats,
  mockApproveRequest,
  mockRejectRequest,
  mockDeleteDoctor,
  mockUpdateDoctor
} from "../data/mockData";

function AdminApi({ children }) {
  const { getCsrfToken } = useAuthContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(null);
  const [requests, setRequests] = useState(null);
  const [stats, setStats] = useState("");
  const [labels, setLabels] = useState(null);
  const [data, setData] = useState(null);
  const [statLoading, setStatLoading] = useState(true);
  const [doctorsCount, setDoctorsCount] = useState(null);
  const [patientsCount, setPatientsCount] = useState(null);
  const [todayAppointments, setTodayAppointments] = useState(null);
  const [todayInscriptions, setTodayInscriptions] = useState(null);
  const [allAppointments, setAllAppointments] = useState(null);
  const [pendingRequests, setPendingRequests] = useState(null);
  const [approveLoading, setApproveLoading] = useState(null);
  const [canceledAppointments, setCanceledAppointments] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [scheduledAppointments, setScheduledAppointments] = useState(null);
  const [allDoctors, setAllDoctors] = useState(null);
  const [doctors, setDoctors] = useState(null);
  const [isAdding, setIsAdding] = useState(null);
  const [specialties, setSpecialties] = useState(null);
  const [allPatients, setAllPatients] = useState(null);
  const [patients, setPatients] = useState(null);
  const [fetchDepend, setFetchDepend] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(null);
  const base = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    specialty_id: "",
    licenseNumber: "",
    yearsExperience: "",
    bio: null,
    phoneNumber: "",
    address: "",
    profilePicture: null,
  };
  const [addingErrors, setAddingErrors] = useState(base);
  const [editingErrors, setEditingErrors] = useState(base);

  // MOCK: Get requests now uses mock data
  const getRequests = async () => {
    setLoading(true);
    try {
      const answer = await getMockRequests();
      setRequests(answer.requests);
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // MOCK: Get stats now uses mock data
  const getStats = async () => {
    try {
      const answer = await getMockStats();
      setStats(answer.stats);
      setLabels(answer.stats.map((stat) => stat.month));
      setData(answer.stats.map((stat) => stat.total));
      setDoctorsCount(answer.doctorsCount);
      setPatientsCount(answer.patientsCount);
      setTodayAppointments(answer.todayAppointments);
      setTodayInscriptions(answer.todayInscriptions);
      setAllAppointments(answer.allAppointmentsCount);
      setPendingRequests(answer.pendingRequests);
      setCanceledAppointments(answer.canceledAppointments);
      setScheduledAppointments(answer.scheduledAppointments);
      setAllDoctors(answer.doctors);
      setDoctors(answer.doctors);
      setSpecialties(answer.specialties);
      setAllPatients(answer.patients);
      setPatients(answer.patients);
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setStatLoading(false);
    }
  };

  // MOCK: Approve request now uses mock data
  const handleApproveRequest = async (patientId, doctorId, appointmentDate) => {
    setApproveLoading(true);
    try {
      const result = await mockApproveRequest(patientId, doctorId, appointmentDate);
      
      if (result.status === 200) {
        setPendingRequests(
          pendingRequests.filter(
            (request) =>
              request.patientInfos.patient.id !== patientId &&
              request.doctorInfos.doctor.id !== doctorId
          )
        );
        setFetchDepend(!fetchDepend);
        setScheduledAppointments(scheduledAppointments);
        setErrorMessage(null);
        showToast(
          "success",
          t("admin.appointments.notifications.label"),
          t("admin.appointments.notifications.approved")
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setApproveLoading(false);
    }
  };

  // MOCK: Reject request now uses mock data
  const handleRejectRequest = async (patientId, doctorId, id) => {
    if (!confirm("This action will delete request permanently!")) {
      return;
    }
    setPendingRequests(pendingRequests.filter((request) => request.id !== id));
    try {
      await mockRejectRequest(patientId, doctorId);
    } catch (err) {
      console.error(err);
    }
  };

  // MOCK: Complete appointment - mock implementation
  const handleCompleteAppointment = async (patientId, doctorId) => {
    try {
      // MOCK: Just log for now, no backend call needed
      console.log("Appointment completed:", { patientId, doctorId });
      showToast(
        "success",
        t("admin.appointments.notifications.label"),
        "Appointment marked as completed"
      );
    } catch (err) {
      console.error(err);
    }
  };

  // MOCK: Remove user now uses mock data
  const removeUser = async (userID) => {
    if (!confirm("This action will delete the doctor permanently.")) {
      return;
    }
    setDoctors(doctors.filter((user) => user.id != userID));
    try {
      const result = await mockDeleteDoctor(userID);
      if (result.status === 200) {
        navigate("/admin/doctors");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // MOCK: Update doctor now uses mock data
  const updateDoctor = async (id, credentials) => {
    try {
      setUpdateLoading(true);
      await mockUpdateDoctor(id, credentials);
      showToast("success", "Success", "Doctor updated successfully");
    } catch (err) {
      console.log(err);
    } finally {
      setUpdateLoading(false);
    }
  };

  // MOCK: Cancel appointments - mock implementation
  const handleCancelAppointments = async (patientId, doctorId) => {
    try {
      // MOCK: Just log for now
      console.log("Appointment cancelled:", { patientId, doctorId });
      showToast(
        "info",
        t("admin.appointments.notifications.label"),
        "Appointment cancelled"
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        getRequests,
        loading,
        requests,
        getStats,
        stats,
        doctorsCount,
        patientsCount,
        statLoading,
        labels,
        data,
        todayAppointments,
        todayInscriptions,
        allAppointments,
        pendingRequests,
        handleApproveRequest,
        handleCancelAppointments,
        approveLoading,
        handleRejectRequest,
        canceledAppointments,
        errorMessage,
        setErrorMessage,
        scheduledAppointments,
        handleCompleteAppointment,
        allDoctors,
        doctors,
        setDoctors,
        base,
        isAdding,
        setIsAdding,
        addingErrors,
        setAddingErrors,
        specialties,
        removeUser,
        allPatients,
        patients,
        setPatients,
        setAllDoctors,
        fetchDepend,
        setFetchDepend,
        editingErrors,
        setEditingErrors,
        updateDoctor,
        updateLoading,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
export const useAdminContext = () => useContext(AdminContext);

export default AdminApi;
