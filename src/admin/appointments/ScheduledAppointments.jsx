import React, { useState, useRef, useEffect } from "react";
import { useAdminContext } from "../../contexts/AdminContext";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../../backend/domain";
import { useAppContext } from "../../contexts/AppApi";

const ScheduledAppointments = () => {
  const { themeToggle } = useAppContext();
  const {
    scheduledAppointments,
    handleCancelAppointments,
    handleResetAppointment,
    handleCompleteAppointment,
    actionLoading,
    errorMessage,
    setErrorMessage,
  } = useAdminContext();
  const [expandedAppointment, setExpandedAppointment] = useState(null);
  const [loadingAppointmentId, setLoadingAppointmentId] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(null);
  const [selectedDateTime, setSelectedDateTime] = useState("");
  const [displayedCount, setDisplayedCount] = useState(10); // Pagination state
  const dateInputRef = useRef(null);

  // Toggle expand/collapse for an appointment card
  const toggleExpand = (id) => {
    if (expandedAppointment === id) {
      setExpandedAppointment(null);
      setShowDatePicker(null);
      setErrorMessage(null); // Clear error when collapsing
    } else {
      setExpandedAppointment(id);
      setErrorMessage(null); // Clear error when expanding
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  // Format time since creation
  const getTimeSince = (dateString) => {
    const now = new Date();
    const created = new Date(dateString);
    const diffInMs = now - created;
    const diffInHrs = diffInMs / (1000 * 60 * 60);

    if (diffInHrs < 1) {
      return "Just now";
    } else if (diffInHrs < 24) {
      return `${Math.floor(diffInHrs)}h ago`;
    } else {
      const days = Math.floor(diffInHrs / 24);
      return `${days}d ago`;
    }
  };

  // Handle reset date initiation
  const onResetDate = (id, e) => {
    if (actionLoading) return;

    e.stopPropagation();
    setShowDatePicker(id);
    setSelectedDateTime("");
    setErrorMessage(null);
    setTimeout(() => {
      if (dateInputRef.current) {
        dateInputRef.current.focus();
      }
    }, 100);
  };

  // Handle reset appointment submission with date-time
  const onSubmitDateTime = async (id, e) => {
    e.stopPropagation();
    if (!selectedDateTime) {
      setErrorMessage("Please select a date and time.");
      return;
    }
    if (new Date(selectedDateTime) < new Date()) {
      setErrorMessage("The date and time must be in the future.");
      return;
    }

    setLoadingAppointmentId(id);
    setErrorMessage(null);

    await handleResetAppointment(id, selectedDateTime);
    setLoadingAppointmentId(null);

    // Only collapse if no error
    if (!errorMessage) {
      setShowDatePicker(null);
      setExpandedAppointment(null);
    }
  };

  // Handle cancel appointment
  const onCancelAppointment = (patientId, doctorId, e) => {
    e.stopPropagation();
    setExpandedAppointment(null);
    setShowDatePicker(null);
    setErrorMessage(null);
    handleCancelAppointments && handleCancelAppointments(patientId, doctorId);
  };

  // Handle confirm appointment
  const onConfirmAppointment = (patientId, doctorId, e) => {
    e.stopPropagation();
    setExpandedAppointment(null);
    setShowDatePicker(null);
    setErrorMessage(null);
    handleCompleteAppointment && handleCompleteAppointment(patientId, doctorId);
  };

  // Handle cancel date-time input
  const onCancelDateTime = (e) => {
    e.stopPropagation();
    setShowDatePicker(null);
    setSelectedDateTime("");
    setErrorMessage(null);
  };

  // Handle show more appointments
  const handleShowMore = () => {
    setDisplayedCount((prev) => prev + 10);
  };

  // Handle show less appointments
  const handleShowLess = () => {
    setDisplayedCount(10);
  };

  // Reset displayedCount when scheduledAppointments changes
  useEffect(() => {
    setDisplayedCount(10);
  }, [scheduledAppointments]);

  // Reset loading state when actionLoading changes
  useEffect(() => {
    if (!actionLoading) {
      setLoadingAppointmentId(null);
    }
  }, [actionLoading]);

  if (!scheduledAppointments || scheduledAppointments.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 text-center">
        <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
          <i className="fas fa-calendar-check text-3xl text-green-500 dark:text-green-400"></i>
        </div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
          No scheduled appointments
        </h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          All appointments have been processed. New scheduled appointments will
          appear here when they are set.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div className="flex items-center mb-3 sm:mb-0">
          <div className="h-8 w-8 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center justify-center mr-3">
            <i className="fas fa-calendar-check text-green-600 dark:text-green-400"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Scheduled Appointments
            <span className="ml-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {scheduledAppointments.length}
            </span>
          </h2>
        </div>
        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 py-1.5 px-3 rounded-full">
          <i className="fas fa-clock mr-2"></i>
          Requires your attention
        </div>
      </div>

      <div className="space-y-5">
        {scheduledAppointments
          .slice(0, displayedCount)
          .map((appointment, index) => {
            const { patientInfos, doctorInfos } = appointment;
            const isExpanded = expandedAppointment === index;
            const isLoading =
              loadingAppointmentId === appointment.id && actionLoading;
            const showDateInput = showDatePicker === appointment.id;

            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden transition-all duration-300"
              >
                {/* Card Header */}
                <div
                  className="p-4 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center cursor-pointer"
                  onClick={() => toggleExpand(index)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative flex -space-x-2">
                      {/* Patient Image */}
                      <div className="relative z-10 h-12 w-12 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-md">
                        {patientInfos.profile?.profilePicture ? (
                          <img
                            src={patientInfos.profile.profilePicture}
                            alt={`${patientInfos.patient.firstName} ${patientInfos.patient.lastName}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                            <i className="fas fa-user text-green-500 dark:text-green-300"></i>
                          </div>
                        )}
                        <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      </div>

                      {/* Doctor Image */}
                      <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-md">
                        {doctorInfos.profile?.profilePicture ? (
                          <img
                            src={doctorInfos.profile.profilePicture}
                            alt={`Dr. ${doctorInfos.doctor.firstName} ${doctorInfos.doctor.lastName}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                            <i className="fas fa-user-md text-green-500 dark:text-green-300"></i>
                          </div>
                        )}
                        <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center">
                        <h3 className="font-medium text-slate-800 dark:text-white">
                          {patientInfos.patient.firstName}{" "}
                          {patientInfos.patient.lastName}
                        </h3>
                        <i className="fas fa-arrow-right mx-2 text-xs text-slate-400"></i>
                        <h3 className="font-medium text-slate-800 dark:text-white">
                          Dr. {doctorInfos.doctor.firstName}{" "}
                          {doctorInfos.doctor.lastName}
                        </h3>
                      </div>
                      <div className="flex items-center mt-1">
                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                          <i className="fas fa-calendar-alt mr-1 text-slate-400"></i>
                          {formatDate(patientInfos.patient.created_at)}
                        </span>
                        <span className="mx-2 text-slate-300 dark:text-slate-600">
                          •
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                          <i className="fas fa-clock mr-1 text-slate-400"></i>
                          {getTimeSince(patientInfos.patient.created_at)}
                        </span>
                        <span className="mx-2 text-slate-300 dark:text-slate-600">
                          •
                        </span>
                        <span className="text-xs bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-300 px-2 py-0.5 rounded-full">
                          {doctorInfos.doctor.specialty?.name || "General"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <button
                      className={`text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      <i className="fas fa-chevron-down"></i>
                    </button>
                  </div>
                </div>

                {/* Card Content - Expanded View */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? "max-h-screen" : "max-h-0"
                  }`}
                >
                  <div className="p-5 bg-slate-50 dark:bg-slate-700/30 grid md:grid-cols-2 gap-5">
                    {/* Patient Info */}
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                      <div className="flex items-center mb-4">
                        <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3">
                          <i className="fas fa-user text-green-500 dark:text-green-300"></i>
                        </div>
                        <h4 className="text-lg font-medium text-slate-800 dark:text-white">
                          Patient Details
                        </h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-user-circle mr-2 w-5 text-center"></i>
                            Full Name
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {patientInfos.patient.firstName}{" "}
                            {patientInfos.patient.lastName}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-envelope mr-2 w-5 text-center"></i>
                            Email
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {patientInfos.email}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-venus-mars mr-2 w-5 text-center"></i>
                            Gender
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {patientInfos.patient.gender
                              ? patientInfos.patient.gender
                                  .charAt(0)
                                  .toUpperCase() +
                                patientInfos.patient.gender.slice(1)
                              : "Not specified"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-birthday-cake mr-2 w-5 text-center"></i>
                            Birth Date
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {patientInfos.patient.birthDate
                              ? formatDate(patientInfos.patient.birthDate)
                              : "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-phone mr-2 w-5 text-center"></i>
                            Phone
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {patientInfos.profile?.phoneNumber ||
                              "Not provided"}
                          </span>
                        </div>
                        {patientInfos.profile?.address && (
                          <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-700">
                            <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                              <i className="fas fa-map-marker-alt mr-2 w-5 text-center"></i>
                              Address
                            </span>
                            <span className="font-medium text-slate-800 dark:text-slate-200">
                              {patientInfos.profile.address}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
                      <div className="flex items-center mb-4">
                        <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3">
                          <i className="fas fa-user-md text-green-500 dark:text-green-300"></i>
                        </div>
                        <h4 className="text-lg font-medium text-slate-800 dark:text-white">
                          Doctor Details
                        </h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-user-md mr-2 w-5 text-center"></i>
                            Full Name
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            Dr. {doctorInfos.doctor.firstName}{" "}
                            {doctorInfos.doctor.lastName}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-envelope mr-2 w-5 text-center"></i>
                            Email
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {doctorInfos.email}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-stethoscope mr-2 w-5 text-center"></i>
                            Specialty
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {doctorInfos.doctor.specialty?.name ||
                              "General Practice"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-briefcase mr-2 w-5 text-center"></i>
                            Experience
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {doctorInfos.doctor.yearsExperience} years
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                            <i className="fas fa-id-card mr-2 w-5 text-center"></i>
                            License
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {doctorInfos.doctor.licenseNumber}
                          </span>
                        </div>
                        {doctorInfos.doctor.available ? (
                          <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-700">
                            <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                              <i className="fas fa-check-circle mr-2 w-5 text-center"></i>
                              Availability
                            </span>
                            <span className="text-sm bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-300 px-2 py-0.5 rounded-full">
                              Available
                            </span>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons and Date Picker */}
                  <div className="p-4 bg-white dark:bg-slate-700/30 border-t border-gray-100 dark:border-slate-700 flex justify-center items-center">
                    <div className="flex flex-col space-y-2 items-end">
                      {isLoading ? (
                        <div className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-md dark:bg-slate-700">
                          <l-cardio
                            size="25"
                            stroke="4"
                            speed="1.5"
                            color={themeToggle ? "white" : "black"}
                          />
                          <span className="ml-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                            Processing...
                          </span>
                        </div>
                      ) : (
                        <>
                          <div className="flex space-x-2">
                            <button
                              onClick={(e) =>
                                onCancelAppointment(
                                  patientInfos.id,
                                  doctorInfos.id,
                                  e
                                )
                              }
                              disabled={actionLoading}
                              className="px-4 py-2 text-xs sm:text-base bg-red-50 hover:bg-red-100 text-red-600 rounded-md transition-colors duration-200 flex items-center text-sm font-medium dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <i className="fas fa-times mr-2"></i>
                              Cancel
                            </button>
                            <button
                              onClick={(e) => onResetDate(appointment.id, e)}
                              disabled={actionLoading}
                              className="px-4 py-2 text-xs sm:text-base bg-yellow-50 hover:bg-yellow-100 text-yellow-600 rounded-md transition-colors duration-200 flex items-center text-sm font-medium dark:bg-yellow-900/30 dark:hover:bg-yellow-900/50 dark:text-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <i className="fas fa-calendar-alt mr-2"></i>
                              Reset Date
                            </button>
                            <button
                              onClick={(e) =>
                                onConfirmAppointment(
                                  patientInfos.patient.id,
                                  doctorInfos.doctor.id,
                                  e
                                )
                              }
                              disabled={actionLoading}
                              className="px-4 py-2 text-xs sm:text-base bg-green-50 hover:bg-green-100 text-green-600 rounded-md transition-colors duration-200 flex items-center text-sm font-medium dark:bg-green-900/30 dark:hover:bg-green-900/50 dark:text-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <i className="fas fa-check mr-2"></i>
                              Complete
                            </button>
                          </div>
                          {showDatePicker === appointment.id && (
                            <div className="flex flex-col gap-2 w-full min-h-fit">
                              <div className="flex flex-row sm:flex-row gap-2 items-center">
                                <input
                                  type="datetime-local"
                                  ref={dateInputRef}
                                  value={selectedDateTime}
                                  min={new Date().toISOString().slice(0, 16)}
                                  onChange={(e) =>
                                    setSelectedDateTime(e.target.value)
                                  }
                                  className="px-3 py-1.5 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-auto max-w-[calc(100%-96px)] sm:max-w-none"
                                  data-testid="datetime-input"
                                />
                                <button
                                  onClick={(e) =>
                                    onSubmitDateTime(appointment.id, e)
                                  }
                                  disabled={!selectedDateTime || actionLoading}
                                  className="h-10 w-10 sm:px-3 sm:py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-200 flex items-center justify-center text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto sm:min-w-[120px]"
                                  data-testid="submit-date-button"
                                >
                                  <i className="fas fa-check sm:mr-2"></i>
                                  <span className="hidden sm:inline">
                                    Submit Date
                                  </span>
                                </button>
                                <button
                                  onClick={(e) => onCancelDateTime(e)}
                                  className="h-10 w-10 sm:px-3 sm:py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-md transition-colors duration-200 flex items-center justify-center text-sm font-medium dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 sm:w-auto sm:min-w-[120px]"
                                  data-testid="cancel-button"
                                >
                                  <i className="fas fa-times sm:mr-2"></i>
                                  <span className="hidden sm:inline">
                                    Cancel
                                  </span>
                                </button>
                              </div>
                              {errorMessage &&
                                showDatePicker === appointment.id && (
                                  <span
                                    className="text-sm text-red-600 dark:text-red-400 block w-full text-left mt-1"
                                    data-testid="error-message"
                                  >
                                    {errorMessage}
                                  </span>
                                )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Pagination Buttons */}
      {scheduledAppointments.length > 10 && (
        <div className="mt-6 flex justify-center space-x-4">
          {displayedCount < scheduledAppointments.length && (
            <button
              onClick={handleShowMore}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-200 flex items-center text-sm font-medium dark:bg-blue-700 dark:hover:bg-blue-800"
            >
              <i className="fas fa-plus mr-2"></i>
              Show More
            </button>
          )}
          {displayedCount > 10 && (
            <button
              onClick={handleShowLess}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-200 flex items-center text-sm font-medium dark:bg-blue-700 dark:hover:bg-blue-800"
            >
              <i className="fas fa-minus mr-2"></i>
              Show Less
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ScheduledAppointments;
