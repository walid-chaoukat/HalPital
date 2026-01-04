import { useEffect } from "react";
import { useBookingContext } from "../contexts/BookingApi";
import { useAppContext } from "../contexts/AppApi";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";
import AOS from "aos";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Booking() {
  const { t } = useTranslation();
  const { themeToggle } = useAppContext();
  const { getAppointments, appointments, loading } = useBookingContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (!appointments) {
      getAppointments();
    }
    console.log(appointments);

    // Initialize AOS animations
    if (typeof AOS !== "undefined") {
      AOS.init({
        once: true,
        duration: 800,
        easing: "ease-out",
      });
    }
  }, []);

  return (
    <div className="py-10 px-4">
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-teal-600 dark:text-teal-400 animate-pulse mb-4">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
          <p className="text-slate-700 dark:text-slate-200 font-medium animate-pulse">
            {t("booking.loading.text")}
          </p>
        </div>
      ) : appointments && appointments.length > 0 ? (
        <div className="max-w-4xl mx-auto">
          <div className="relative mb-12">
            {/* Header with gradient background */}
            <div className="relative bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-600 dark:to-blue-600 rounded-2xl shadow-lg px-8 py-6 mb-10">
              {/* Subtle pattern overlay */}
              <div
                className="absolute inset-0 opacity-10 rounded-2xl"
                style={{
                  backgroundImage:
                    "url('data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3z'%3E%3C/path%3E%3C/svg%3E')",
                }}
              ></div>

              {/* Abstract decorative elements */}

              <div className="flex items-center relative z-10">
                <div className="flex-shrink-0 mr-5">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-inner">
                    <i className="fa-solid fa-calendar-check text-white text-xl sm:text-2xl "></i>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white">
                    {t("booking.header.title")}
                  </h1>
                  <p className="text-white/80 text-sm sm:text-base mt-1">
                    {appointments.length > 1
                      ? t("booking.header.subtitle_other", {
                          count: appointments.length,
                        })
                      : t("booking.header.subtitle_one", {
                          count: appointments.length,
                        })}
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute -z-10 top-10 -left-10 w-20 h-20 rounded-full bg-teal-500 dark:bg-teal-600 opacity-10 blur-xl"></div>
            <div className="absolute -z-10 bottom-0 -right-10 w-20 h-20 rounded-full bg-blue-500 dark:bg-blue-600 opacity-10 blur-xl"></div>
          </div>

          {/* Appointments list */}
          <div className="space-y-6">
            {appointments.map((appointment, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border border-slate-100 dark:border-slate-700"
              >
                <div className="h-2 bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-600 dark:to-blue-600"></div>
                <div className="p-6">
                  <div className="flex flex-col md:flex-row items-center">
                    {/* Doctor Image */}
                    <div className="mb-4 md:mb-0 md:mr-6">
                      <div className="relative">
                        {/* Subtle glow effect for the profile image */}
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-600 dark:to-blue-600 rounded-full blur-sm opacity-30"></div>

                        {/* Profile image with border */}
                        <div className="relative">
                          <div className="p-1 bg-white dark:bg-slate-700 rounded-full shadow-md">
                            <img
                              src={appointment.profilePicture}
                              alt={t("booking.appointment.image_alt", {
                                firstName: appointment.firstName,
                                lastName: appointment.lastName,
                              })}
                              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-teal-500 dark:border-teal-400"
                            />
                          </div>
                          <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></div>
                        </div>
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="flex-grow text-center md:text-left">
                      <h2
                        className="text-xl font-bold text-slate-800 dark:text-white mb-1 hover:underline cursor-pointer transition"
                        onClick={() =>
                          navigate(`/profile/${appointment.user_id}`)
                        }
                      >
                        {t("booking.appointment.doctor_name", {
                          firstName: appointment.firstName,
                          lastName: appointment.lastName,
                        })}
                      </h2>
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400 mb-3">
                        <i className="fa-solid fa-stethoscope mr-2"></i>
                        {t(
                          `booking.specialties.${appointment.specialty.toLowerCase()}`,
                          { defaultValue: appointment.specialty }
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center mt-3 space-y-2 sm:space-y-0 sm:space-x-6">
                        <div className="flex items-center justify-center md:justify-start">
                          <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mr-3">
                            <i className="fa-solid fa-calendar-day text-teal-600 dark:text-teal-400"></i>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {t("booking.appointment.date_label")}
                            </p>
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                              {new Date(
                                appointment.appointmentDate
                              ).toLocaleDateString(undefined, {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-center md:justify-start">
                          <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mr-3">
                            <i className="fa-solid fa-clock text-teal-600 dark:text-teal-400"></i>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {t("booking.appointment.time_label")}
                            </p>
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                              {new Date(
                                appointment.appointmentDate
                              ).toLocaleTimeString(undefined, {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Status indicator */}
                    <div className="mt-4 md:mt-0 md:ml-4">
                      <div className="flex flex-col items-center">
                        <span className="px-4 py-1.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                          {t("booking.appointment.status_confirmed")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 max-w-md mx-auto border border-slate-100 dark:border-slate-700 text-center">
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-600 dark:to-blue-600 text-white mb-6">
              <i className="fa-solid fa-calendar-xmark text-2xl"></i>
            </div>

            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              {t("booking.no_appointments.title")}
            </h2>

            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {t("booking.no_appointments.subtitle")}
            </p>

            <button
              className="py-2.5 px-5 bg-gradient-to-r from-teal-500 to-blue-500 dark:from-teal-600 dark:to-blue-600 text-white rounded-lg shadow-md hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2 mx-auto"
              onClick={() => navigate("/doctors")}
            >
              <i className="fa-solid fa-plus"></i>
              {t("booking.no_appointments.button")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Booking;
