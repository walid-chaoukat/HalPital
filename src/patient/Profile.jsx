import { use, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppContext } from "../contexts/AppApi";
import { useAuthContext } from "../contexts/AuthApi";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Award,
  Clock,
} from "lucide-react";
import BookingApi, { useBookingContext } from "../contexts/BookingApi";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";
import NotFound from "./NotFound";
import AOS from "aos";
import { getMockUserById } from "../data/mockData";

function Profile() {
  const { t } = useTranslation();
  const { themeToggle } = useAppContext();
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout, logoutLoading, userInfos } = useAuthContext();
  const { makeAppointment } = useBookingContext();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof AOS !== "undefined") {
      AOS.init({
        once: true,
        duration: 800,
      });
    }
  }, []);
  const primaryLight = "from-[#D2691E] to-[#E69F5F]";
  const primaryDark = "from-[#C04000] to-[#D96B2B]";
  const primaryLightSolid = "bg-[#D2691E]";
  const primaryDarkSolid = "bg-[#C04000]";
  const primaryLightText = "text-[#D2691E]";
  const primaryDarkText = "text-[#C04000]";
  const primaryLightBg = "bg-[#D2691E]/10";
  const primaryDarkBg = "bg-[#C04000]/20";
  const primaryBorder = "border-[#D2691E]";
  const primaryDarkBorder = "border-[#C04000]";

  useEffect(() => {
    const getUser = async () => {
      try {
        // MOCK: Using mock function instead of backend fetch
        const answer = await getMockUserById(id);
        setUser(answer.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <l-cardio
          size="55"
          stroke="4"
          speed="1.5"
          color={themeToggle ? "white" : "black"}
        />
      </div>
    );
  }

  if (!user || !userInfos) {
    return (
      <div className="flex justify-center items-center py-12">
        <motion.div
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500 rounded-full opacity-70 blur-sm"></div>
              <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-slate-900">
                <UserCircle
                  className="w-8 h-8 text-teal-600 dark:text-teal-400"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              {t("profile.not_found.title")}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {t("profile.not_found.description")}
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/"
                className="py-3 px-6 bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500 text-white rounded-xl shadow-md hover:shadow-lg hover:shadow-teal-500/20 dark:hover:shadow-teal-400/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                {t("profile.not_found.go_back_home")}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center px-4 py-10">
      <div
        className="w-full max-w-3xl"
        data-aos="fade-up"
        data-aos-duration="400"
      >
        <div className="relative mx-auto">
          <div className="relative max-w-2xl mx-auto overflow-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 transition-shadow duration-300 hover:shadow-2xl">
            <div className="relative h-48 bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "url('data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E')",
                }}
              ></div>

              <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-white/10"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/10"></div>

              {user?.role_id === 2 && user.doctor?.available && (
                <div
                  className="absolute top-4 right-4 bg-white text-teal-600 dark:text-teal-400 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-10 flex items-center"
                  data-aos="fade-down"
                  data-aos-delay="200"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                  {t("profile.available_now")}
                </div>
              )}
            </div>

            <div className="relative -mt-24 text-center px-6">
              <div
                className="inline-block"
                data-aos="zoom-in"
                data-aos-delay="100"
              >
                <div className="relative p-1 bg-white dark:bg-slate-800 rounded-full transition-transform hover:scale-105 duration-300">
                  <img
                    src={user?.profile?.profilePicture}
                    alt={t("profile.image_alt")}
                    className="w-36 h-36 object-cover rounded-full border-2 border-teal-500 dark:border-teal-400"
                  />
                </div>
              </div>
            </div>

            <div className="px-8 py-8 pt-4">
              <div
                className="text-center mb-6"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                  {user?.role_id === 2
                    ? `Dr. ${user.doctor?.firstName} ${user.doctor?.lastName}`
                    : `${user.patient?.firstName} ${user.patient?.lastName}`}
                </h1>

                {user?.role_id === 2 && (
                  <div className="mt-2" data-aos="fade-up" data-aos-delay="300">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 text-sm font-medium">
                      <Award className="w-4 h-4" />
                      {user.doctor?.specialty?.name
                        ? t(
                            `profile.specialty.${user.doctor.specialty.name.toLowerCase()}`
                          )
                        : t("profile.specialty_not_set")}
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-8" data-aos="fade-up" data-aos-delay="300">
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-5 border border-slate-100 dark:border-slate-700">
                  <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {user?.profile?.bio || t("profile.bio_not_set")}
                  </p>
                </div>
              </div>

              {user?.role_id === 2 && (
                <div
                  className="space-y-4 mb-8"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <h2 className="text-sm uppercase text-teal-600 dark:text-teal-400 font-semibold tracking-wider">
                    {t("profile.professional_information")}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200 hover:shadow-md">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 mr-3">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t("profile.license_number_label")}
                        </p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white font-mono">
                          {user.doctor?.licenseNumber || t("profile.na")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200 hover:shadow-md">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 mr-3">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t("profile.experience_label")}
                        </p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {user.doctor?.yearsExperience || "0"}{" "}
                          {t("profile.years")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200 hover:shadow-md">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 mr-3">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t("profile.availability_label")}
                        </p>
                        {user.doctor?.available ? (
                          <p className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>{" "}
                            {t("profile.available")}
                          </p>
                        ) : (
                          <p className="text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1">
                            <span className="w-2 h-2 bg-red-500 rounded-full"></span>{" "}
                            {t("profile.unavailable")}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div
                className="space-y-4 mb-8"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <h2 className="text-sm uppercase text-teal-600 dark:text-teal-400 font-semibold tracking-wider">
                  {t("profile.contact_information")}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200 hover:shadow-md">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 mr-3">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t("profile.email_label")}
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.email || t("profile.email_not_set")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-all duration-200 hover:shadow-md">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400 mr-3">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t("profile.phone_label")}
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.profile?.phone || t("profile.phone_not_set")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col sm:flex-row gap-4 mt-8"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                {userInfos?.id === user?.id ? (
                  <>
                    <div className="flex-1">
                      <Link
                        to={
                          userInfos.role_id == 1
                            ? `/profiles/edit/${user?.profile?.id}`
                            : `/doctor/profiles/edit/${user?.profile?.id}`
                        }
                      >
                        <button className="w-full py-3 bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
                          <UserCircle className="w-5 h-5" />
                          {t("profile.edit_profile")}
                        </button>
                      </Link>
                    </div>

                    <button
                      onClick={logout}
                      className="flex-1 py-3 border-2 border-red-500 dark:border-red-600 text-red-500 dark:text-red-500 hover:bg-red-500 hover:text-white dark:hover:bg-red-600 dark:hover:text-white rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 font-medium hover:scale-[1.02] active:scale-[0.98]"
                      disabled={logoutLoading}
                    >
                      {logoutLoading ? (
                        <div className="w-5 h-5 border-2 border-red-500 dark:border-red-600 border-t-transparent dark:border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                          </svg>
                          {t("profile.logout")}
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  userInfos?.role_id === 1 &&
                  user?.role_id === 2 && (
                    <button
                      onClick={() => makeAppointment(user.doctor.id)}
                      disabled={!user.doctor?.available}
                      className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                        user.doctor?.available
                          ? "bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500 text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <Calendar className="w-5 h-5" />
                      {user.doctor?.available
                        ? t("profile.book_appointment")
                        : t("profile.currently_unavailable")}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
