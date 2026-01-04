import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// MOCK: Removed domain import
// import domain from "../../backend/domain";
import { useAppContext } from "../../contexts/AppApi";
import { useAdminContext } from "../../contexts/AdminContext";
import { getMockDoctorById } from "../../data/mockData";

function DoctorShow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { themeToggle } = useAppContext();
  const { removeUser } = useAdminContext();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  // MOCK: Using mock data instead of backend fetch
  useEffect(() => {
    const getDoctor = async () => {
      try {
        const answer = await getMockDoctorById(id);
        setUser(answer.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getDoctor();
  }, [id]);
  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <l-cardio
            size="55"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "#2DD4BF" : "#14B8A6"}
          />
        </div>
      ) : user ? (
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden">
            {/* Header Banner */}
            <div className="bg-teal-500 dark:bg-teal-600 h-32 relative"></div>

            {/* Doctor Profile Section */}
            <div className="px-6 py-8 md:px-8 relative">
              {/* Profile Picture */}
              <div className="absolute -top-16 left-6 md:left-8">
                <div className="h-32 w-32 rounded-full ring-4 ring-white dark:ring-slate-800 overflow-hidden bg-slate-200 dark:bg-slate-700 flex items-center justify-center shadow-lg">
                  {user.profile && user.profile.profilePicture ? (
                    <img
                      src={user.profile.profilePicture}
                      alt={`Dr. ${user.doctor.firstName} ${user.doctor.lastName}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <i className="text-5xl text-slate-400 dark:text-slate-500 fa fa-user-md"></i>
                  )}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="pt-16 md:flex md:justify-between md:items-start">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white">
                    Dr. {user.doctor.firstName} {user.doctor.lastName}
                  </h1>

                  <div className="flex items-center mt-2 text-slate-600 dark:text-slate-400">
                    <i className="fa fa-stethoscope mr-2"></i>
                    <span>
                      {user.doctor.specialty
                        ? user.doctor.specialty.name
                        : "Specialty not specified"}
                    </span>
                  </div>

                  <div className="flex items-center mt-1 text-slate-600 dark:text-slate-400">
                    <i className="fa fa-calendar-check mr-2"></i>
                    <span>
                      {user.doctor.yearsExperience} Years of Experience
                    </span>
                  </div>
                </div>

                <div className="mt-4 md:mt-0">
                  <div
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      user.doctor.available
                        ? "bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400"
                    }`}
                  >
                    <i
                      className={`fa fa-circle text-xs mr-2 ${
                        user.doctor.available
                          ? "text-teal-500 dark:text-teal-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    ></i>
                    {user.doctor.available ? "Available" : "Unavailable"}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-3">
                    <i className="fa fa-id-card mr-2"></i>Contact Information
                  </h3>

                  <div className="space-y-3">
                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-envelope"></i>
                      </div>
                      <div className="flex-1 text-slate-700 dark:text-slate-300">
                        {user.email}
                      </div>
                    </div>

                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-phone"></i>
                      </div>
                      <div className="flex-1 text-slate-700 dark:text-slate-300">
                        {user.profile && user.profile.phoneNumber ? (
                          user.profile.phoneNumber
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400 italic">
                            Not provided
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-map-marker-alt"></i>
                      </div>
                      <div className="flex-1 text-slate-700 dark:text-slate-300">
                        {user.profile && user.profile.address ? (
                          user.profile.address
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400 italic">
                            Not provided
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-3">
                    <i className="fa fa-user-md mr-2"></i>Professional Details
                  </h3>

                  <div className="space-y-3">
                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-certificate"></i>
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          License:
                        </span>
                        <span className="ml-2 text-slate-600 dark:text-slate-400">
                          {user.doctor.licenseNumber}
                        </span>
                      </div>
                    </div>

                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-graduation-cap"></i>
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Specialty:
                        </span>
                        <span className="ml-2 text-slate-600 dark:text-slate-400">
                          {user.doctor.specialty
                            ? user.doctor.specialty.name
                            : "Not specified"}
                        </span>
                      </div>
                    </div>

                    <div className="flex">
                      <div className="w-8 text-slate-500 dark:text-slate-400">
                        <i className="fa fa-briefcase"></i>
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Experience:
                        </span>
                        <span className="ml-2 text-slate-600 dark:text-slate-400">
                          {user.doctor.yearsExperience} years
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Biography Section */}
              <div className="mt-6 bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-3">
                  <i className="fa fa-book-medical mr-2"></i>Biography
                </h3>

                <div className="text-slate-600 dark:text-slate-400">
                  {user.profile && user.profile.bio ? (
                    <p>{user.profile.bio}</p>
                  ) : (
                    <p className="italic">No biography available.</p>
                  )}
                </div>
              </div>

              {/* Specialty Description */}
              {user.doctor.specialty && user.doctor.specialty.description && (
                <div className="mt-6 bg-slate-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-3">
                    <i className="fa fa-stethoscope mr-2"></i>About{" "}
                    {user.doctor.specialty.name}
                  </h3>

                  <div className="text-slate-600 dark:text-slate-400">
                    <p>{user.doctor.specialty.description}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate(`/admin/doctors/edit/${user.id}`)}
                  className="flex-1 bg-teal-50 dark:bg-slate-700 hover:bg-teal-100 dark:hover:bg-slate-600 text-teal-600 dark:text-teal-400 font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  <i className="fa fa-edit mr-2"></i>
                  Edit
                </button>

                <button
                  onClick={() => removeUser(user.id)}
                  className="flex-1 bg-rose-50 dark:bg-slate-700 hover:bg-rose-100 dark:hover:bg-slate-600 text-rose-600 dark:text-rose-400 font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  <i className="fa fa-trash-alt mr-2"></i>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl text-slate-400 dark:text-slate-500 mb-4">
            <i className="fa fa-user-slash"></i>
          </div>
          <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300">
            Doctor Not Found
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            The doctor profile you're looking for doesn't exist or has been
            removed.
          </p>
        </div>
      )}
    </div>
  );
}

export default DoctorShow;
