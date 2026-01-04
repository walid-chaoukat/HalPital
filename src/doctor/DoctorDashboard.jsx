import React, { useEffect } from "react";
import { useDoctorContext } from "../contexts/DoctorApi";
import { useAppContext } from "../contexts/AppApi";
import { useTranslation } from "react-i18next";
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  ClipboardList,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";

function DoctorDashboard() {
  const { t } = useTranslation();
  const { themeToggle } = useAppContext();
  const { 
    getStats, 
    statsLoading, 
    stats, 
    recentRequests, 
    upcomingAppointments 
  } = useDoctorContext();

  useEffect(() => {
    getStats();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <l-cardio
          size="60"
          stroke="4"
          speed="1.5"
          color={themeToggle ? "white" : "black"}
        />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Patients",
      value: stats?.totalPatients || 0,
      icon: <Users className="w-6 h-6" />,
      gradient: "from-blue-500 to-indigo-600",
      delay: "100"
    },
    {
      title: "Today's Appointments",
      value: stats?.todayAppointments || 0,
      icon: <Calendar className="w-6 h-6" />,
      gradient: "from-teal-500 to-emerald-600",
      delay: "200"
    },
    {
      title: "Completed",
      value: stats?.completedAppointments || 0,
      icon: <CheckCircle className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-600",
      delay: "300"
    },
    {
      title: "Pending Requests",
      value: stats?.pendingRequests || 0,
      icon: <Clock className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-600",
      delay: "400"
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full mb-20">
      {/* Header Section */}
      <div className="mb-8 lg:mb-12" data-aos="fade-up">
        <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent mb-2">
          Doctor Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((card, idx) => (
          <div 
            key={idx}
            data-aos="fade-up" 
            data-aos-delay={card.delay}
            className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-lg transform hover:scale-[1.02] transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-white/20 rounded-lg">
                {card.icon}
              </div>
              <span className="text-3xl font-bold">{card.value}</span>
            </div>
            <p className="text-white/80 font-medium">{card.title}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div 
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
          data-aos="fade-right"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-500" />
              Upcoming Appointments
            </h2>
            <Link to="/doctor/appointments" className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="p-0">
            {upcomingAppointments?.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img 
                          src={apt.patientInfos.profile.profilePicture} 
                          className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 dark:border-slate-600"
                          alt="Patient"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white capitalize">
                            {apt.patientInfos.patient.firstName} {apt.patientInfos.patient.lastName}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {formatDate(apt.appointmentDate)}
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 text-xs font-bold rounded-full uppercase">
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-slate-500 dark:text-slate-400">No upcoming appointments</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Requests */}
        <div 
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
          data-aos="fade-left"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-500" />
              New Requests
            </h2>
            <Link to="/doctor/requests" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="p-0">
            {recentRequests?.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentRequests.map((req) => (
                  <div key={req.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img 
                          src={req.patientInfos.profile.profilePicture} 
                          className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 dark:border-slate-600"
                          alt="Patient"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white capitalize">
                            {req.patientInfos.patient.firstName} {req.patientInfos.patient.lastName}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                             Requested on {formatDate(req.created_at)}
                          </p>
                        </div>
                      </div>
                      <Link 
                        to="/doctor/requests" 
                        className="p-2 transition-transform hover:translate-x-1"
                      >
                         <ArrowRight className="w-5 h-5 text-slate-400" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-slate-500 dark:text-slate-400">No pending requests</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
