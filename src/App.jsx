import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Patient from "./layouts/Patient";
import Home from "./components/Home";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Email from "./auth/Email";
import Password from "./auth/Password";
import AppApi from "./contexts/AppApi";
import AuthApi from "./contexts/AuthApi";
import Booking from "./patient/Bookings";
import Doctors from "./doctor";
import Profile from "./patient/Profile";
import EditProfile from "./patient/EditProfile";
import DoctorApi from "./contexts/DoctorApi";
import Show from "./doctor/show";
import BookingApi from "./contexts/BookingApi";
import DoctorLayout from "./layouts/Doctor";
import Requests from "./doctor/Requests";
import IsDoctor from "./Routes/IsDoctor";
import Appointments from "./doctor/Appointments";
import Admin from "./layouts/Admin";
import AdminAppointments from "./admin/AdminAppointments";
import AdminApi from "./contexts/AdminContext";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import DoctorHome from "./doctor/DoctorHome";
import DoctorDashboard from "./doctor/DoctorDashboard";
import AdminHome from "./admin/AdminHome";
import PendingAppointments from "./admin/appointments/PendingAppointments";
import ScheduledAppointments from "./admin/appointments/ScheduledAppointments";
import CanceledAppointments from "./admin/appointments/CanceledAppointments";
import ManageDoctors from "./admin/doctors/ManageDoctors";
import AddDoctor from "./admin/doctors/AddDoctor";
import DoctorShow from "./admin/doctors/DoctorShow";
import ManagePatients from "./admin/patients/ManagePatients";
import AddPatient from "./admin/patients/AddPatient";
import EditDoctor from "./doctor/EditDoctor";
import Analystics from "./admin/charts/Analystics";
import IsAdmin from "./Routes/IsAdmin";
import IsPatient from "./Routes/IsLogged";
import Guest from "./Routes/Guest";
import NotFound from "./NotFound";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1200, // Animation duration (optional)
      easing: "ease-in-out", // Animation easing (optional)
    });
  }, []);
  return (
    <>
      <Router>
        <AppApi>
          <AuthApi>
            <BookingApi>
              <DoctorApi>
                <AdminApi>
                  <Routes>
                    <Route
                      path="/"
                      element={
                        // <IsPatient>
                        <Patient />
                        // </IsPatient>
                      }
                    >
                      <Route index element={<Home />} />
                      <Route
                        path="/login"
                        element={
                          //<Guest>
                          <Login />
                          //</Guest>
                        }
                      />
                      <Route
                        path="/signup"
                        element={
                          //<Guest>
                          <Signup />
                          //</Guest>
                        }
                      />
                      <Route
                        path="/email"
                        element={
                          //<Guest>
                          <Email />
                          //</Guest>
                        }
                      />
                      <Route
                        path="/password-reset/:token"
                        element={
                          // <Guest>
                          <Password />
                          //</Guest>
                        }
                      />
                      <Route
                        path="/appointments"
                        element={
                          // <IsPatient>
                          <Booking />
                          // {/* </IsPatient> */}
                        }
                      />
                      <Route path="/profile/:id" element={<Profile />} />
                      <Route
                        path="/profiles/edit/:id"
                        element={<EditProfile />}
                      />
                      <Route path="/doctors" element={<Doctors />} />
                      <Route path="/doctors/:id" element={<Show />} />
                    </Route>
                    {/*  */}

                    <Route
                      path="/doctor"
                      element={
                        // <IsDoctor>
                        <DoctorLayout />
                        // </IsDoctor>
                      }
                    >
                      <Route index element={<DoctorHome />} />
                      <Route path="/doctor/requests" element={<Requests />} />
                      <Route
                        path="/doctor/appointments"
                        element={<Appointments />}
                      />
                      <Route
                        path="/doctor/dashboard"
                        element={<DoctorDashboard />}
                      />
                      <Route path="/doctor/profile/:id" element={<Profile />} />
                      <Route
                        path="/doctor/profiles/edit/:id"
                        element={<EditProfile />}
                      />
                    </Route>
                    <Route
                      path="/admin"
                      element={
                        // <IsAdmin>
                        <Admin />
                        // </IsAdmin>
                      }
                    >
                      <Route index element={<AdminHome />} />
                      <Route
                        path="/admin/appointments"
                        element={<AdminAppointments />}
                      />
                      <Route
                        path="/admin/appointments/pending"
                        element={<PendingAppointments />}
                      />
                      <Route
                        path="/admin/appointments/scheduled"
                        element={<ScheduledAppointments />}
                      />
                      <Route
                        path="/admin/appointments/canceled"
                        element={<CanceledAppointments />}
                      />
                      <Route
                        path="/admin/doctors"
                        element={<ManageDoctors />}
                      />
                      <Route
                        path="/admin/doctors/add"
                        element={<AddDoctor />}
                      />
                      <Route
                        path="/admin/doctors/:id"
                        element={<DoctorShow />}
                      />
                      <Route
                        path="/admin/doctors/edit/:id"
                        element={<EditDoctor />}
                      />
                      <Route
                        path="/admin/patients"
                        element={<ManagePatients />}
                      />
                      <Route
                        path="/admin/patients/:id"
                        element={<Profile />}
                      />
                      <Route
                        path="/admin/patients/edit/:id"
                        element={<EditProfile />}
                      />
                      <Route
                        path="/admin/patients/add"
                        element={<AddPatient />}
                      />
                      <Route
                        path="/admin/reports/analytics"
                        element={<Analystics />}
                      />
                    </Route>
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </AdminApi>
              </DoctorApi>
            </BookingApi>
          </AuthApi>
        </AppApi>
      </Router>
    </>
  );
}

export default App;
