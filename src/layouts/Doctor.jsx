import { useState, useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Theme from "../ui/ThemeToggle";
import { useAuthContext } from "../contexts/AuthApi";
import AOS from "aos";
import LanguageSelector from "../LanguageSelector";

const DoctorLayout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { userInfos, user } = useAuthContext();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="min-h-screen flex flex-col  bg-[#e9e9e7] dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 transition-all duration-300">
      <div
        className={`sticky top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <header className="w-full px-6 md:px-12 py-4 transition-all duration-300">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigate("/doctor")}
              data-aos="fade-right"
            >
              <div className="flex flex-col">
                <h1 className="font-bold text-xl md:text-2xl text-slate-800 dark:text-white tracking-tight">
                  <span className="fontClicker text-4xl sm:text-5xl text-[#00b7a7]">
                    H
                  </span>
                  <span className="font-medium">alPital</span>
                  <span className="ml-2 text-sm font-semibold bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-2 py-0.5 rounded">
                    {t("doctor_layout.logo_role")}
                  </span>
                </h1>
                <span className="text-xs text-teal-600 dark:text-teal-400 font-medium tracking-wider -mt-1">
                  {t("doctor_layout.physician_portal")}
                </span>
              </div>
            </div>

            <nav
              className="hidden md:flex items-center space-x-8"
              data-aos="fade-down"
              data-aos-delay="100"
            >
              {[
                {
                  name: t("doctor_layout.nav.requests"),
                  path: "/doctor/requests",
                  icon: "fa-clipboard-list",
                },
                {
                  name: t("doctor_layout.nav.appointments"),
                  path: "/doctor/appointments",
                  icon: "fa-calendar-check",
                },
                {
                  name: t("doctor_layout.nav.dashboard"),
                  path: "/doctor/dashboard",
                  icon: "fa-chart-bar",
                },
              ].map(({ name, path, icon }) => (
                <NavLink
                  key={name}
                  to={path}
                  className={({ isActive }) =>
                    `relative py-2 px-3 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400 flex items-center gap-2 ${
                      isActive ? "text-teal-600 dark:text-teal-400" : ""
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <i
                        className={`fas ${icon} ${
                          isActive
                            ? "text-teal-600 dark:text-teal-400"
                            : "text-slate-500 dark:text-slate-400"
                        } transition-colors duration-300`}
                      ></i>
                      {name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 dark:bg-teal-400"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              {userInfos && (
                <div className="relative">
                  <NavLink
                    to={`/doctor/profile/${userInfos.id}`}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2 py-2 px-3 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400 ${
                        isActive ? "text-teal-600 dark:text-teal-400" : ""
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="relative flex items-center justify-center w-8 h-8">
                          <i
                            className={`fas fa-user-md text-lg ${
                              isActive
                                ? "text-teal-600 dark:text-teal-400"
                                : "text-slate-600 dark:text-slate-300"
                            } transition-colors duration-300`}
                          ></i>
                        </div>
                        <span>{t("doctor_layout.nav.my_profile")}</span>
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 dark:bg-teal-400"></span>
                        )}
                      </>
                    )}
                  </NavLink>
                </div>
              )}
            </nav>

            <div
              className="flex items-center space-x-4"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <div className="relative">
                <button className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-300 relative">
                  <i className="fas fa-bell text-slate-600 dark:text-slate-300"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>

              <button className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-300">
                <Theme />
              </button>

              <LanguageSelector
                onChange={changeLanguage}
                value={i18n.language}
                t={t}
              />
              <button
                className="md:hidden p-2 text-slate-700 dark:text-slate-200"
                onClick={() => setIsNavOpen(!isNavOpen)}
              >
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </header>

        <div
          className={`md:hidden bg-white dark:bg-slate-800 px-6 transition-all duration-300 overflow-hidden ${
            isNavOpen ? "max-h-96 py-4" : "max-h-0 py-0"
          }`}
        >
          <div className="space-y-4">
            {[
              {
                name: t("doctor_layout.nav.requests"),
                path: "/doctor/requests",
                icon: "fa-clipboard-list",
              },
              {
                name: t("doctor_layout.nav.appointments"),
                path: "/doctor/appointments",
                icon: "fa-calendar-check",
              },
              {
                name: t("doctor_layout.nav.dashboard"),
                path: "/doctor/dashboard",
                icon: "fa-chart-bar",
              },
            ].map(({ name, path, icon }) => (
              <div
                key={name}
                className="transform transition-transform duration-300 hover:translate-x-2"
              >
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 ${
                      isActive
                        ? "text-teal-600 dark:text-teal-400 font-medium"
                        : "text-slate-700 dark:text-slate-200"
                    } text-lg transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400`
                  }
                  onClick={() => setIsNavOpen(false)}
                >
                  <i
                    className={`fas ${icon} ${
                      location.pathname === path
                        ? "text-teal-600 dark:text-teal-400"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  ></i>
                  {name}
                </NavLink>
              </div>
            ))}

            {userInfos && (
              <div className="transform transition-transform duration-300 hover:translate-x-2">
                <NavLink
                  to={`/doctor/profile/${userInfos.id}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 ${
                      isActive
                        ? "text-teal-600 dark:text-teal-400 font-medium"
                        : "text-slate-700 dark:text-slate-200"
                    } text-lg transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400`
                  }
                  onClick={() => setIsNavOpen(false)}
                >
                  <i
                    className={`fas fa-user-md ${
                      location.pathname === `/doctor/profile/${userInfos.id}`
                        ? "text-teal-600 dark:text-teal-400"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  ></i>
                  <span>{t("doctor_layout.nav.my_profile")}</span>
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 transition-all duration-300 ease-in-out max-w-7xl mx-auto w-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02] dark:opacity-[0.01]">
          <div className="absolute top-20 left-10 text-teal-500">
            <i className="fas fa-stethoscope text-6xl"></i>
          </div>
          <div className="absolute bottom-40 right-10 text-teal-500">
            <i className="fas fa-heartbeat text-5xl"></i>
          </div>
          <div className="absolute top-1/2 left-1/3 text-teal-400">
            <i className="fas fa-notes-medical text-4xl"></i>
          </div>
        </div>

        <div
          key={location.pathname}
          data-aos="fade-up"
          data-aos-duration="600"
          className="w-full"
        >
          <Outlet />
          {children}
        </div>
      </main>

      <footer className="py-8 px-6 bg-white dark:bg-slate-800 transition-all duration-300 mt-auto border-t border-slate-100 dark:border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div data-aos="fade-right">
              <div className="flex items-center space-x-3 mb-4">
                <span className="font-bold text-xl text-slate-800 dark:text-white">
                  <span className="fontClicker text-3xl text-[#00b9a5]">H</span>
                  alPital
                  <span className="ml-1 text-xs font-semibold bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-1.5 py-0.5 rounded">
                    {t("doctor_layout.logo_role")}
                  </span>
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {t("doctor_layout.footer.description")}
              </p>
              <div className="flex mt-4 space-x-2">
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <i className="fab fa-facebook-f text-sm"></i>
                </a>
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <i className="fab fa-twitter text-sm"></i>
                </a>
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <i className="fab fa-instagram text-sm"></i>
                </a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="100">
              <h4 className="font-semibold text-slate-800 dark:text-white mb-4">
                {t("doctor_layout.footer.medical_resources.title")}
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-file-medical-alt text-xs"></i>
                    {t(
                      "doctor_layout.footer.medical_resources.clinical_guidelines"
                    )}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-pills text-xs"></i>
                    {t(
                      "doctor_layout.footer.medical_resources.medication_database"
                    )}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-microscope text-xs"></i>
                    {t("doctor_layout.footer.medical_resources.lab_references")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-book-medical text-xs"></i>
                    {t(
                      "doctor_layout.footer.medical_resources.medical_library"
                    )}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-procedures text-xs"></i>
                    {t(
                      "doctor_layout.footer.medical_resources.procedure_protocols"
                    )}
                  </a>
                </li>
              </ul>
            </div>

            <div data-aos="fade-left" data-aos-delay="200">
              <h4 className="font-semibold text-slate-800 dark:text-white mb-4">
                {t("doctor_layout.footer.technical_support.title")}
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <i className="fas fa-headset text-teal-600 dark:text-teal-400 mt-0.5"></i>
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("doctor_layout.footer.technical_support.available_247")}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-phone text-teal-600 dark:text-teal-400"></i>
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("doctor_layout.footer.technical_support.phone")}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-envelope text-teal-600 dark:text-teal-400"></i>
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("doctor_layout.footer.technical_support.email")}
                  </span>
                </li>
                <li className="flex items-center gap-2 mt-3">
                  <a
                    href="#"
                    className="px-4 py-2 bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 rounded-md flex items-center justify-center gap-2 hover:bg-teal-200 dark:hover:bg-teal-800 transition-colors"
                  >
                    <i className="fas fa-question-circle"></i>
                    {t("doctor_layout.footer.technical_support.help_center")}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-500">
            <div>
              © {new Date().getFullYear()} {t("doctor_layout.footer.copyright")}
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("doctor_layout.footer.privacy_policy")}
              </a>
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("doctor_layout.footer.terms_of_service")}
              </a>
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("doctor_layout.footer.hipaa_compliance")}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DoctorLayout;
