import React, { useState, useCallback } from "react";
import { useAdminContext } from "../../contexts/AdminContext";
import { Link, useNavigate } from "react-router-dom";
import { debounce } from "lodash";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../../backend/domain";

function ManagePatients() {
  const { allPatients, patients, setPatients, removeUser } = useAdminContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(4);
  const navigate = useNavigate();

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPatients =
    patients?.slice(indexOfFirstItem, indexOfLastItem) ?? [];
  const totalPages = patients?.length
    ? Math.ceil(patients.length / itemsPerPage)
    : 1;

  const handleSearch = useCallback(
    debounce((term) => {
      if (!allPatients || !Array.isArray(allPatients)) {
        setPatients([]);
        setCurrentPage(1);
        return;
      }

      const filtered =
        term.trim() === ""
          ? allPatients
          : allPatients.filter(
              (user) =>
                user?.patient &&
                ((user.patient.firstName?.toLowerCase().includes(term) ??
                  false) ||
                  (user.patient.lastName?.toLowerCase().includes(term) ??
                    false) ||
                  (user.email?.toLowerCase().includes(term) ?? false) ||
                  (user.patient.gender?.toLowerCase().includes(term) ?? false))
            );
      setPatients(filtered);
      const newTotalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
      setCurrentPage((prev) => Math.min(prev, newTotalPages));
    }, 300),
    [allPatients, setPatients, itemsPerPage]
  );

  const onSearchChange = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    handleSearch(term);
  };

  if (!allPatients) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-slate-600 dark:text-slate-400">
          Loading patients...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-xl shadow-xl p-6 mb-6 w-full transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50">
      <div className="relative mb-8">
        <div className="absolute top-0 left-0 h-2 w-full bg-gradient-to-r from-teal-400 via-blue-500 to-indigo-600 rounded-t-xl"></div>
        <div className="flex items-center pt-5">
          <div className="mr-4 p-3 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Patients Management
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage hospital patients with ease
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <Link
          to="/admin/patients/add"
          className="inline-flex items-center justify-center px-5 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 group"
        >
          <span className="absolute inset-0 bg-white rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-sm md:text-base">Add New Patient</span>
        </Link>

        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-teal-500 dark:text-teal-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="search"
            value={searchTerm}
            onChange={onSearchChange}
            className="w-full pl-12 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm text-slate-800 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200 shadow-sm hover:shadow-md"
            placeholder="Search patients by name, gender..."
          />
        </div>
      </div>

      {currentPatients.length > 0 ? (
        <>
          <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
              <thead className="bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider"
                  >
                    ID
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider"
                  >
                    Gender
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-left text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                {currentPatients.map((user, index) => (
                  <tr
                    key={user.id ?? index}
                    className="hover:bg-slate-50 dark:hover:bg-slate-700/70 transition-colors duration-150"
                  >
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-medium text-slate-700 dark:text-slate-300">
                      <div className="flex items-center">
                        <span className="bg-slate-100 dark:bg-slate-700 rounded-md px-2 py-1 text-slate-600 dark:text-slate-300">
                          {user.id ?? "N/A"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white border-2 border-teal-400 dark:border-teal-600 overflow-hidden shadow-md">
                          <img
                            src={
                              user.profile?.profilePicture
                                ? user.profile.profilePicture
                                : "/default-profile.png"
                            }
                            alt={user.patient?.firstName ?? "Patient"}
                            onError={(e) =>
                              (e.target.src = "/default-profile.png")
                            }
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900 dark:text-white">
                            {(user.patient?.firstName ?? "") +
                              " " +
                              (user.patient?.lastName ?? "")}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-sm text-slate-700 dark:text-slate-300 flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-2 text-slate-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        {user.email ?? "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-gradient-to-r from-teal-50 to-blue-50 text-teal-600 dark:from-slate-700 dark:to-slate-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900/30 shadow-sm">
                        {user.patient?.gender ?? "N/A"}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() =>
                            user.id && navigate(`/admin/patients/${user.id}`)
                          }
                          className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-slate-700 dark:text-slate-300 transition-all duration-200 hover:shadow-md group"
                          title="View Details"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 group-hover:text-blue-500 transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() =>
                            user.id &&
                            navigate(`/admin/patients/edit/${user.id}`)
                          }
                          className="p-2 bg-teal-50 hover:bg-teal-100 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-teal-600 dark:text-teal-400 transition-all duration-200 hover:shadow-md group"
                          title="Edit"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 group-hover:text-teal-500 transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={() => user.id && removeUser(user.id)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-rose-600 dark:text-rose-400 transition-all duration-200 hover:shadow-md group"
                          title="Delete"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 group-hover:text-rose-500 transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-5">
            {currentPatients.map((user, index) => (
              <div
                key={user.id ?? index}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-5">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center text-white font-medium text-lg shadow-md">
                        {(user.patient?.firstName?.charAt(0) ?? "") +
                          (user.patient?.lastName?.charAt(0) ?? "")}
                      </div>
                      <div className="ml-3">
                        <h3 className="font-semibold text-slate-800 dark:text-white">
                          {(user.patient?.firstName ?? "") +
                            " " +
                            (user.patient?.lastName ?? "")}
                        </h3>
                        <div className="text-sm text-slate-600 dark:text-slate-400 flex items-center mt-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 mr-1 text-slate-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          {user.email ?? "N/A"}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-gradient-to-r from-teal-50 to-blue-50 text-teal-600 dark:from-slate-700 dark:to-slate-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900/30 shadow-sm">
                      {user.patient?.gender ?? "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mt-2 mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                      />
                    </svg>
                    ID:{" "}
                    <span className="font-medium ml-1">{user.id ?? "N/A"}</span>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end space-x-3">
                    <button
                      onClick={() =>
                        user.id && navigate(`/admin/patients/${user.id}`)
                      }
                      className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-slate-700 dark:text-slate-300 transition-all duration-200 hover:shadow-md group"
                      title="View Details"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 group-hover:text-blue-500 transition-colors duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() =>
                        user.id && navigate(`/admin/patients/edit/${user.id}`)
                      }
                      className="p-2.5 bg-teal-50 hover:bg-teal-100 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-teal-600 dark:text-teal-400 transition-all duration-200 hover:shadow-md group"
                      title="Edit"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 group-hover:text-teal-500 transition-colors duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => user.id && removeUser(user.id)}
                      className="p-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-rose-600 dark:text-rose-400 transition-all duration-200 hover:shadow-md group"
                      title="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 group-hover:text-rose-500 transition-colors duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-8 text-sm">
            <div className="mb-4 sm:mb-0 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700">
              Showing{" "}
              <span className="font-medium text-teal-600 dark:text-teal-400">
                {indexOfFirstItem + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-teal-600 dark:text-teal-400">
                {Math.min(indexOfLastItem, patients?.length ?? 0)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-teal-600 dark:text-teal-400">
                {patients?.length ?? 0}
              </span>{" "}
              patients
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`p-2.5 rounded-lg flex items-center justify-center ${
                  currentPage === 1
                    ? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed"
                    : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700"
                } transition-all duration-200`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <span className="mx-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-lg font-medium shadow-md">
                {currentPage}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className={`p-2.5 rounded-lg flex items-center justify-center ${
                  currentPage === totalPages
                    ? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed"
                    : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700"
                } transition-all duration-200`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
          <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-full p-6 mb-6 shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12 text-slate-500 dark:text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-700 dark:text-white mb-2">
            No patients found
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
            There are no patients matching your search criteria or no patients
            have been added to the system yet.
          </p>
          <Link
            to="/admin/patients/add"
            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add Your First Patient</span>
          </Link>
        </div>
      )}
    </div>
  );
}

export default ManagePatients;
