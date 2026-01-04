import React, { useEffect, useState } from "react";
import { useBookingContext } from "../contexts/BookingApi";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
import { useNavigate } from "react-router-dom";
// MOCK: Removed Cookies import - not needed for mock
// import Cookies from "js-cookie";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";
import { useTranslation } from "react-i18next";
import { mockAcceptDoctorRequest, mockDeclineDoctorRequest } from "../data/mockData";

function Requests() {
  const { t } = useTranslation();
  const { themeToggle, showToast } = useAppContext();
  const { getCsrfToken, userInfos } = useAuthContext();
  const { getDoctorRequests, requests, gettingRequests, last, setLast } =
    useBookingContext();
  const [acceptLoading, setAcceptLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (userInfos && !last) {
      getDoctorRequests(userInfos.doctor.id);
    }
  }, []);

  const accept = async (patientId) => {
    setAcceptLoading(true);
    setLast(
      last.filter((request) => request.patientInfos.patient.id != patientId)
    );
    try {
      getCsrfToken();
      // MOCK: Using mock function instead of backend fetch
      const answer = await mockAcceptDoctorRequest();
      showToast(
        "success",
        t("doctor_requests.notifications.title"),
        t("doctor_requests.notifications.accept_success")
      );
      console.log(answer);
    } catch (err) {
      showToast(
        "error",
        t("doctor_requests.notifications.title"),
        t("doctor_requests.notifications.accept_error")
      );
      console.error(err);
    } finally {
      setAcceptLoading(false);
    }
  };

  const decline = async (patientId, doctorId) => {
    if (!confirm(t("doctor_requests.notifications.decline_confirm"))) {
      return;
    }
    setLast(
      last.filter((request) => request.patientInfos.patient.id != patientId)
    );
    try {
      // MOCK: Using mock function instead of backend fetch
      const answer = await mockDeclineDoctorRequest();
      showToast(
        "success",
        t("doctor_requests.notifications.title"),
        t("doctor_requests.notifications.decline_success")
      );
      console.log(answer);
    } catch (err) {
      showToast(
        "error",
        t("doctor_requests.notifications.title"),
        t("doctor_requests.notifications.decline_error")
      );
      console.error("error", err);
    } finally {
      //
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full mb-20">
      {gettingRequests ? (
        <div className="flex items-center justify-center py-32">
          <l-cardio
            size="60"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "white" : "black"}
          />
        </div>
      ) : last && last.length > 0 ? (
        <>
          {/* Header Section */}
          <div className="mb-8 lg:mb-12" data-aos="fade-up">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent mb-4">
                {t("doctor_requests.header.title")}
              </h1>
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <div className="h-1.5 w-20 bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full mr-4 shadow-sm"></div>
                <div className="h-1 w-12 bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full opacity-60"></div>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
                {t("doctor_requests.header.description")}
              </p>
            </div>
          </div>

          {/* Requests Grid */}
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {last.map((request, index) => (
              <div
                key={index}
                className="group relative bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50 hover:border-teal-300/30 dark:hover:border-teal-400/30 hover:-translate-y-2 overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50/20 via-transparent to-emerald-50/20 dark:from-teal-900/10 dark:via-transparent dark:to-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative p-6 lg:p-7">
                  {/* Patient Profile Section */}
                  <div className="flex items-start mb-6">
                    <div className="relative flex-shrink-0">
                      <div className="w-18 h-18 lg:w-20 lg:h-20 rounded-2xl overflow-hidden ring-4 ring-white/50 dark:ring-slate-700/50 group-hover:ring-teal-200/50 dark:group-hover:ring-teal-800/50 transition-all duration-300 shadow-lg">
                        <img
                          src={
                            request?.patientInfos?.profile?.profilePicture
                              ? request.patientInfos.profile.profilePicture
                              : "https://i.pinimg.com/736x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                          }
                          alt={t("doctor_requests.card.profile_alt")}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      {/* Status Indicator */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-white dark:border-slate-800 shadow-sm animate-pulse"></div>
                    </div>

                    <div className="ml-5 flex-1 min-w-0">
                      <h3
                        className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer transition-all duration-300 mb-2 truncate group-hover:text-teal-600 dark:group-hover:text-teal-400"
                        onClick={() =>
                          navigate(`/profile/${request.patientInfos.id}`)
                        }
                      >
                        {request.patientInfos.patient.firstName}{" "}
                        {request.patientInfos.patient.lastName}
                      </h3>

                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center mr-3 group-hover:bg-teal-200 dark:group-hover:bg-teal-800/50 transition-colors duration-300">
                            <i className="fas fa-id-card-alt text-teal-600 dark:text-teal-400"></i>
                          </div>
                          <span className="font-medium">
                            {t("doctor_requests.card.id_label")}{" "}
                            {request.patientInfos.patient.id}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-100/80 dark:border-slate-700/80">
                    <button
                      onClick={() => accept(request.id)}
                      className="flex-1 py-3.5 px-6 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-xl transition-all duration-300 font-semibold flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                    >
                      <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center mr-3">
                        <i className="fas fa-check text-sm"></i>
                      </div>
                      {t("doctor_requests.card.buttons.accept")}
                    </button>

                    <button
                      onClick={() =>
                        decline(
                          request.patientInfos.patient.id,
                          userInfos.doctor.id,
                          request.id
                        )
                      }
                      className="flex-1 py-3.5 px-6 bg-white/90 dark:bg-slate-700/90 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border-2 border-slate-200/80 dark:border-slate-600/80 hover:border-slate-300 dark:hover:border-slate-500 rounded-xl transition-all duration-300 font-semibold flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                    >
                      <div className="w-5 h-5 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center mr-3">
                        <i className="fas fa-times text-sm text-slate-600 dark:text-slate-400"></i>
                      </div>
                      {t("doctor_requests.card.buttons.decline")}
                    </button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-teal-200/20 to-emerald-200/20 dark:from-teal-800/20 dark:to-emerald-800/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-emerald-200/20 to-teal-200/20 dark:from-emerald-800/20 dark:to-teal-800/20 rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center text-center py-20 lg:py-32 my-10">
          <div className="relative mb-8">
            {/* Animated Background Circle */}
            <div className="absolute inset-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 rounded-full animate-pulse"></div>

            {/* Icon Container */}
            <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-gradient-to-br from-white/80 to-slate-50/80 dark:from-slate-800/80 dark:to-slate-900/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fas fa-calendar-check text-2xl text-white"></i>
              </div>
            </div>

            {/* Floating Decoration */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full animate-bounce shadow-lg"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full animate-pulse shadow-lg"></div>
          </div>

          <div className="max-w-lg">
            <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent mb-4">
              {t("doctor_requests.empty.title")}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t("doctor_requests.empty.description")}
            </p>

            {/* Decorative Line */}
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

export default Requests;
