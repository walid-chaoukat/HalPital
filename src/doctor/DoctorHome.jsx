import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Users,
  Award,
  CheckSquare,
  BarChart2,
  Stethoscope,
  FileText,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { useNavigate } from "react-router-dom";

export default function DoctorHome() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Initialize AOS animation library if it exists in the global scope
    if (typeof window !== "undefined" && window.AOS) {
      window.AOS.init({
        duration: 1000,
        once: false,
      });
    }
  }, []);

  const stats = [
    {
      id: 1,
      value: "2.5k+",
      label: t("doctor_home.stats.patients_treated"),
      color: "text-teal-600 dark:text-teal-400",
    },
    {
      id: 2,
      value: "98%",
      label: t("doctor_home.stats.success_rate"),
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      id: 3,
      value: "24/7",
      label: t("doctor_home.stats.support_available"),
      color: "text-teal-600 dark:text-teal-400",
    },
  ];

  const features = [
    {
      id: 1,
      icon: <Calendar className="w-6 h-6" />,
      title: t("doctor_home.features.appointment_management.title"),
      description: t("doctor_home.features.appointment_management.description"),
    },
    {
      id: 2,
      icon: <FileText className="w-6 h-6" />,
      title: t("doctor_home.features.patient_records.title"),
      description: t("doctor_home.features.patient_records.description"),
    },
    {
      id: 3,
      icon: <BarChart2 className="w-6 h-6" />,
      title: t("doctor_home.features.analytics_dashboard.title"),
      description: t("doctor_home.features.analytics_dashboard.description"),
    },
    {
      id: 4,
      icon: <Clock className="w-6 h-6" />,
      title: t("doctor_home.features.time_saving_tools.title"),
      description: t("doctor_home.features.time_saving_tools.description"),
    },
  ];

  return (
    <div className="transition-opacity duration-1000 ease-in-out">
      {/* Hero Section */}
      <div
        className={`px-4 py-16 max-w-6xl mx-auto transition-opacity duration-1000 ease-in-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div data-aos="fade-down" data-aos-duration="1500">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                  <span className="italic">W</span>alPital
                </span>{" "}
                <span className="block mt-2">
                  {t("doctor_home.hero.title")}
                </span>
              </h2>
            </div>

            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {t("doctor_home.hero.description")}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-6"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              {stats.map((stat) => (
                <div key={stat.id} className="flex items-center">
                  <div className={`text-2xl font-bold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="ml-2 text-sm text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="flex flex-col sm:flex-row gap-4"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="600"
            >
              <button 
                onClick={() => navigate("/doctor/appointments")}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {t("doctor_home.hero.buttons.view_appointments")}
              </button>
              <button 
                onClick={() => navigate("/doctor/dashboard")}
                className="px-6 py-3 bg-white border-2 border-teal-500 text-teal-600 font-medium rounded-lg shadow hover:shadow-md transform hover:scale-105 transition-all duration-300"
              >
                Dashboard
              </button>
            </div>
          </div>

          <div
            className="hidden md:block"
            data-aos="fade-left"
            data-aos-duration="1500"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-200 dark:from-blue-900 dark:to-teal-800 rounded-2xl transform -rotate-3"></div>
              <div className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl transform rotate-3">
                <div className="flex items-center justify-between mb-4 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <div className="flex items-center">
                    <Stethoscope className="w-5 h-5 text-teal-600 dark:text-teal-400 mr-2" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      {t("doctor_home.hero.schedule.title")}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {t("doctor_home.hero.schedule.appointments_count", {
                      count: 8,
                    })}
                  </span>
                </div>

                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {t("doctor_home.hero.schedule.patient", {
                            number: item,
                          })}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("doctor_home.hero.schedule.checkup")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-teal-600 dark:text-teal-400">
                          {8 + item}:00 AM
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("doctor_home.hero.schedule.duration")}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="text-center pt-2">
                    <button className="text-teal-600 dark:text-teal-400 text-sm font-medium hover:underline">
                      {t("doctor_home.hero.schedule.view_full")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 dark:bg-gray-800/50 rounded-xl mt-8">
        <div className="max-w-6xl mx-auto px-4">
          <h2
            className="text-3xl font-bold mb-12 text-gray-900 dark:text-white text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {t("doctor_home.features.title")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
              {t("doctor_home.features.tools")}
            </span>{" "}
            {t("doctor_home.features.subtitle")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={100 * (index + 1)}
              >
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4 text-teal-600 dark:text-teal-400">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl p-8 text-center">
          <h3
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {t("doctor_home.cta.title")}
          </h3>
          <p
            className="text-white/90 max-w-3xl mx-auto mb-6"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {t("doctor_home.cta.description")}
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <button className="px-6 py-3 bg-white text-teal-600 font-semibold rounded-lg shadow hover:shadow-lg transition-all duration-300">
              {t("doctor_home.cta.buttons.complete_profile")}
            </button>
            <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300">
              {t("doctor_home.cta.buttons.view_tutorial")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
