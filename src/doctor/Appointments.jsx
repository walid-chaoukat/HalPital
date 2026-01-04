import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDoctorContext } from "../contexts/DoctorApi";
import { useAppContext } from "../contexts/AppApi";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";
// MOCK: Removed Cookies import - not needed for mock
// import Cookies from "js-cookie";
import { mockDeclineDoctorRequest } from "../data/mockData";

function Appointments() {
  const { t } = useTranslation();
  const { themeToggle } = useAppContext();
  const { getDoctorsAppointments, appointments, getLoading, setAppointments } =
    useDoctorContext();

  const handleRejectAppointment = async (id) => {
    if (!confirm(t("doctor_appointments.confirm_reject"))) {
      return;
    }
    setAppointments(
      appointments.filter((appointment) => appointment.id !== id)
    );
    try {
      // MOCK: Using mock function instead of backend fetch
      const answer = await mockDeclineDoctorRequest();
      console.log(answer);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!appointments) {
      getDoctorsAppointments();
    }
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full mb-20">
      {getLoading ? (
        <div className="flex items-center justify-center py-32">
          <l-cardio
            size="60"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "white" : "black"}
          />
        </div>
      ) : appointments && appointments.length > 0 ? (
        <>
          <div className="mb-8 lg:mb-12" data-aos="fade-up">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent mb-4">
                {t("doctor_appointments.title")}
              </h1>
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <div className="h-1.5 w-20 bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full mr-4 shadow-sm"></div>
                <div className="h-1 w-12 bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full opacity-60"></div>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                {t("doctor_appointments.subtitle")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8 lg:mb-12">
            <div
              className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-100 text-sm font-medium">
                    {t("doctor_appointments.stats.total")}
                  </p>
                  <p className="text-2xl font-bold">{appointments.length}</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="fas fa-calendar-alt text-xl"></i>
                </div>
              </div>
            </div>

            <div
              className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">
                    {t("doctor_appointments.stats.scheduled")}
                  </p>
                  <p className="text-2xl font-bold">
                    {
                      appointments.filter((apt) => apt.status === "Scheduled")
                        .length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="fas fa-clock text-xl"></i>
                </div>
              </div>
            </div>

            <div
              className="bg-gradient-to-br from-teal-600 to-slate-600 rounded-2xl p-6 text-white shadow-lg"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-100 text-sm font-medium">
                    {t("doctor_appointments.stats.completed")}
                  </p>
                  <p className="text-2xl font-bold">
                    {
                      appointments.filter((apt) => apt.status === "Completed")
                        .length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="fas fa-check-circle text-xl"></i>
                </div>
              </div>
            </div>

            <div
              className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-6 text-white shadow-lg"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-200 text-sm font-medium">
                    {t("doctor_appointments.stats.cancelled")}
                  </p>
                  <p className="text-2xl font-bold">
                    {
                      appointments.filter((apt) => apt.status === "Cancelled")
                        .length
                    }
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <i className="fas fa-times-circle text-xl"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:gap-8">
            {appointments.map((appointment, index) => (
              <div
                key={appointment.id}
                className="group relative bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50 hover:border-teal-300/50 dark:hover:border-teal-400/50 overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
                      appointment.status === "Scheduled"
                        ? "bg-gradient-to-r from-teal-500 to-emerald-500 text-white"
                        : appointment.status === "Completed"
                        ? "bg-gradient-to-r from-teal-600 to-slate-600 text-white"
                        : appointment.status === "Cancelled"
                        ? "bg-gradient-to-r from-slate-500 to-slate-600 text-white"
                        : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                    }`}
                  >
                    {t(
                      `doctor_appointments.status.${appointment.status.toLowerCase()}`
                    )}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-teal-50/20 via-transparent to-emerald-50/20 dark:from-teal-900/10 dark:via-transparent dark:to-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative p-6 lg:p-8">
                  <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                    <div className="lg:col-span-1">
                      <div className="flex items-start space-x-4">
                        <div className="relative flex-shrink-0">
                          <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden ring-4 ring-white/50 dark:ring-slate-700/50 group-hover:ring-teal-200/50 dark:group-hover:ring-teal-800/50 transition-all duration-300 shadow-lg">
                            <img
                              src={
                                appointment.doctorInfos?.profile?.profilePicture
                                  ? appointment.doctorInfos.profile.profilePicture
                                  : "https://i.pinimg.com/736x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                              }
                              alt={t("doctor_appointments.doctor_image_alt")}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full border-3 border-white dark:border-slate-800 flex items-center justify-center shadow-lg">
                            <i className="fas fa-user-md text-xs text-white"></i>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                            {t("doctor_appointments.doctor_prefix")}{" "}
                            {appointment.doctorInfos?.doctor?.firstName}{" "}
                            {appointment.doctorInfos?.doctor?.lastName}
                          </h3>

                          <div className="space-y-3">
                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-300">
                                <i className="fas fa-stethoscope text-teal-600 dark:text-teal-400"></i>
                              </div>
                              <span className="font-medium">
                                {appointment.doctorInfos?.doctor?.specialty
                                  ?.name
                                  ? t(
                                      `doctor_appointments.specialty.${appointment.doctorInfos.doctor.specialty.name.toLowerCase()}`
                                    )
                                  : t("doctor_appointments.specialty_not_set")}
                              </span>
                            </div>

                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-800/50 transition-colors duration-300">
                                <i className="fas fa-award text-emerald-600 dark:text-emerald-400"></i>
                              </div>
                              <span className="font-medium">
                                {
                                  appointment.doctorInfos?.doctor
                                    ?.yearsExperience
                                }{" "}
                                {t("doctor_appointments.years_experience")}
                              </span>
                            </div>

                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-slate-200 dark:group-hover:bg-slate-600/50 transition-colors duration-300">
                                <i className="fas fa-id-badge text-slate-600 dark:text-slate-400"></i>
                              </div>
                              <span className="font-medium">
                                {t("doctor_appointments.license")}{" "}
                                {appointment.doctorInfos?.doctor?.licenseNumber}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-1">
                      <div className="flex items-start space-x-4">
                        <div className="relative flex-shrink-0">
                          <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden ring-4 ring-white/50 dark:ring-slate-700/50 group-hover:ring-purple-200/50 dark:group-hover:ring-purple-800/50 transition-all duration-300 shadow-lg">
                            <img
                              src={
                                appointment.patientInfos?.profile
                                  ?.profilePicture
                                  ? appointment.patientInfos.profile.profilePicture
                                  : "https://i.pinimg.com/736x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                              }
                              alt={t("doctor_appointments.patient_image_alt")}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-3 border-white dark:border-slate-800 flex items-center justify-center shadow-lg">
                            <i className="fas fa-user text-xs text-white"></i>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                            {appointment.patientInfos?.patient?.firstName}{" "}
                            {appointment.patientInfos?.patient?.lastName}
                          </h4>

                          <div className="space-y-3">
                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-purple-200 dark:group-hover:bg-purple-800/50 transition-colors duration-300">
                                <i className="fas fa-envelope text-purple-600 dark:text-purple-400"></i>
                              </div>
                              <span className="font-medium truncate">
                                {appointment.patientInfos?.email}
                              </span>
                            </div>

                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-pink-200 dark:group-hover:bg-pink-800/50 transition-colors duration-300">
                                <i
                                  className={`fas ${
                                    appointment.patientInfos?.patient
                                      ?.gender === "male"
                                      ? "fa-mars"
                                      : "fa-venus"
                                  } text-pink-600 dark:text-pink-400`}
                                ></i>
                              </div>
                              <span className="font-medium capitalize">
                                {t(
                                  `doctor_appointments.gender.${appointment.patientInfos?.patient?.gender}`
                                )}
                              </span>
                            </div>

                            <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800/50 transition-colors duration-300">
                                <i className="fas fa-birthday-cake text-indigo-600 dark:text-indigo-400"></i>
                              </div>
                              <span className="font-medium">
                                {new Date(
                                  appointment.patientInfos?.patient?.birthDate
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-1">
                      <div className="h-full flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700/50 dark:to-slate-800/50 rounded-xl p-4 border border-slate-200/50 dark:border-slate-600/50">
                            <h5 className="text-lg font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                              <i className="fas fa-info-circle text-teal-500 mr-2"></i>
                              {t("doctor_appointments.details.title")}
                            </h5>

                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">
                                  {t("doctor_appointments.details.id")}:
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-white">
                                  #{appointment.id}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-600 dark:text-slate-400">
                                  {t("doctor_appointments.details.status")}:
                                </span>
                                <span
                                  className={`font-semibold ${
                                    appointment.status === "Scheduled"
                                      ? "text-teal-600"
                                      : appointment.status === "Completed"
                                      ? "text-green-600"
                                      : appointment.status === "Cancelled"
                                      ? "text-red-600"
                                      : "text-amber-600"
                                  }`}
                                >
                                  {t(
                                    `doctor_appointments.status.${appointment.status.toLowerCase()}`
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 mt-6">
                          {appointment.status === "Scheduled" && (
                            <button
                              onClick={() => {
                                setAppointments(
                                  appointments.filter(
                                    (app) => app.id !== appointment.id
                                  )
                                );
                                handleRejectAppointment(appointment.id);
                              }}
                              className="flex-1 py-3 px-4 bg-white/90 dark:bg-slate-700/90 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-2 border-slate-200/80 dark:border-slate-600/80 hover:border-slate-300 dark:hover:border-slate-500 rounded-xl transition-all duration-300 font-semibold flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                            >
                              <i className="fas fa-calendar-times mr-2"></i>
                              {t("doctor_appointments.actions.cancel")}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-teal-200/20 to-emerald-200/20 dark:from-teal-800/20 dark:to-emerald-800/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-emerald-200/20 to-teal-200/20 dark:from-emerald-800/20 dark:to-teal-800/20 rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 lg:py-32 my-10">
          <div className="relative mb-8">
            <div className="absolute inset-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 rounded-full animate-pulse"></div>

            <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-gradient-to-br from-white/80 to-slate-50/80 dark:from-slate-800/80 dark:to-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fas fa-calendar-plus text-2xl text-white"></i>
              </div>
            </div>

            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full animate-bounce shadow-lg"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full animate-pulse shadow-lg"></div>
          </div>

          <div className="max-w-lg">
            <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent mb-4">
              {t("doctor_appointments.empty.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t("doctor_appointments.empty.description")}
            </p>

            <div className="flex items-center justify-center mt-6">
              <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"></div>
              <div className="w-2 h-2 bg-teal-400 rounded-full mx-3"></div>
              <div className="h-1 w-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointments;
