import React, { useEffect, useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";

import "react-phone-number-input/style.css";
import { useParams } from "react-router-dom";
import { useAdminContext } from "../contexts/AdminContext";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";

function EditDoctor() {
  const { id } = useParams();
  const {
    allDoctors,
    base,
    specialties,
    setEditingErrors,
    editingErrors,
    updateDoctor,
    updateLoading,
  } = useAdminContext();
  const [doctor, setDoctor] = useState(null);
  const [preview, setPreview] = useState("/doctors/default.jpg");
  const [credentials, setCredentials] = useState(base);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(() => ({ ...credentials, [name]: value }));
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCredentials(() => ({ ...credentials, profilePicture: file }));
    if (file) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onloadend = () => {
        setPreview(fileReader.result);
      };
    }
  };

  const isFileImage = (file) => {
    return file && file.type.startsWith("image/");
  };

  const handleClick = () => {
    setEditingErrors(base);
    const newErrors = {};
    // Email validation
    if (credentials.email.trim() === "") {
      newErrors.email = "The email field is required.";
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        credentials.email
      )
    ) {
      newErrors.email = "The email format is invalid.";
    }

    // Password validation
    if (credentials.password && !/^(?=.*\d).{5,}$/.test(credentials.password)) {
      newErrors.password =
        "The password must be at least 5 characters and include a number.";
    }

    // First Name validation
    if (credentials.firstName.trim() === "") {
      newErrors.firstName = "The first name field is required.";
    } else if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.firstName)) {
      newErrors.firstName =
        "The first name must start with a capital letter and be 2-25 characters.";
    }

    // Last Name validation
    if (credentials.lastName.trim() === "") {
      newErrors.lastName = "The last name field is required.";
    } else if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.lastName)) {
      newErrors.lastName =
        "The last name must start with a capital letter and be 2-25 characters.";
    }

    // Phone Number validation
    if (phone && phone.trim() !== "") {
      if (!isValidPhoneNumber(phone)) {
        newErrors.phoneNumber = "The phone number format is invalid.";
      } else {
        setCredentials((prev) => ({ ...prev, phoneNumber: phone }));
      }
    }

    // Address validation
    if (
      credentials.address &&
      !/^\d+[A-Za-z]?(?:[-\s]\d+)?\s+[A-Za-z\s]+(?:[A-Za-z0-9\s,.#]*(?:Apt|Suite|Unit)\s+[A-Za-z0-9]+)?$/.test(
        credentials.address
      )
    ) {
      newErrors.address = "The address format is invalid (e.g., 123 Main St).";
    }

    // Specialty validation
    if (!credentials.specialty_id) {
      newErrors.specialty_id = "The specialty field is required.";
    }

    // License Number validation
    if (credentials.licenseNumber.trim() === "") {
      newErrors.licenseNumber = "The license number field is required.";
    } else if (!/^[A-Za-z0-9-]{5,20}$/.test(credentials.licenseNumber)) {
      newErrors.licenseNumber =
        "The license number must be 5-20 alphanumeric characters.";
    }

    // Years of Experience validation
    if (
      credentials.yearsExperience === "" ||
      credentials.yearsExperience == null
    ) {
      newErrors.yearsExperience = "The years of experience field is required.";
    } else if (
      isNaN(credentials.yearsExperience) ||
      credentials.yearsExperience < 0 ||
      credentials.yearsExperience > 70
    ) {
      newErrors.yearsExperience =
        "Years of experience must be between 0 and 70.";
    }

    if (
      credentials.profilePicture &&
      !isFileImage(credentials.profilePicture)
    ) {
      newErrors.profilePicture = "The file should be of image type only.";
    }

    // Bio validation (optional, but limit length)
    if (credentials.bio && credentials.bio.length > 1000) {
      newErrors.bio = "The biography must not exceed 1000 characters.";
    }

    if (Object.keys(newErrors).length > 0) {
      setEditingErrors(() => newErrors);
      return;
    }
    const formData = new FormData();

    // formData.append("_method", "PUT");

    Object.keys(credentials).forEach((key) => {
      if (key !== "profilePicture" && credentials[key] != null) {
        formData.append(key, credentials[key]);
      }
    });
    if (credentials.profilePicture) {
      formData.append("profilePicture", credentials.profilePicture);
    }
    updateDoctor(id, formData);
  };
  useEffect(() => {
    if (!allDoctors) {
      return;
    }
    const doctorToFind = allDoctors.find((user) => user.id == id);
    if (doctorToFind) {
      setDoctor(() => doctorToFind);
      setPhone(() => doctorToFind.profile?.phoneNumber);
      setCredentials({
        email: doctorToFind.email || "",
        password: "",
        firstName: doctorToFind.doctor?.firstName || "",
        lastName: doctorToFind.doctor?.lastName || "",
        address: doctorToFind.profile?.address || "",
        specialty_id: doctorToFind.doctor?.specialty_id || "",
        licenseNumber: doctorToFind.doctor?.licenseNumber || "",
        yearsExperience: doctorToFind.doctor?.yearsExperience || "",
        bio: doctorToFind.profile?.bio || "",
        profilePicture: null,
      });
      setLoading(false);
      // MOCK: Using direct URL from mock data
      setPreview(
        doctorToFind.profile.profilePicture
      );
    }
  }, [allDoctors]);
  return (
    <>
      {loading ? (
        <p>Loading ...</p>
      ) : doctor ? (
        <>
          <style>
            {`
          @keyframes slide-in {
            from {
              transform: translateX(-20px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes errorFadeIn {
            from {
              opacity: 0;
              transform: translateY(-5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slide-in {
            animation: slide-in 0.5s ease-out forwards;
          }
          .animate-fade-in {
            animation: fade-in 0.6s ease-out forwards;
          }
          .animate-fade-in-delay-1 {
            animation: fade-in 0.6s ease-out 0.1s forwards;
          }
          .animate-fade-in-delay-2 {
            animation: fade-in 0.6s ease-out 0.2s forwards;
          }
          .animate-fade-in-delay-3 {
            animation: fade-in 0.6s ease-out 0.3s forwards;
          }
          .animate-fade-in-delay-4 {
            animation: fade-in 0.6s ease-out 0.4s forwards;
          }
          .error-message {
            animation: errorFadeIn 0.3s ease-out forwards;
          }
          .PhoneInput {
            display: flex;
            align-items: center;
          }
          .PhoneInputInput {
            background-color: transparent !important;
            border: none !important;
            padding: 0 !important;
            font-size: inherit !important;
            line-height: inherit !important;
            outline: none !important;
            box-shadow: none !important;
          }
          .PhoneInputCountrySelect {
            background-color: transparent !important;
            border: none !important;
            padding: 0 !important;
            font-size: inherit !important;
            line-height: inherit !important;
            outline: none !important;
            box-shadow: none !important;
          }
          .PhoneInputCountryIcon {
            box-shadow: none !important;
          }
        `}
          </style>
          <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-4xl w-full mx-auto">
              <div className="bg-white dark:bg-[#1d293d] rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 border border-gray-100 dark:border-gray-700">
                {/* Header */}
                <div className="bg-gradient-to-r from-teal-500 to-cyan-600 dark:from-teal-700 dark:to-cyan-800 px-8 py-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.15%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4%2v-2h-4zm0-30v4h-4v2h4v4h2v-4h4V8h-4V4h-2zm-4 6h-2v4h-4v2h4v4h2v-4h4v-2h-4v-4zm8 22h2v-4h4v-2h-4v-4h-2v4h-4v2h4v4z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
                  <h1 className="text-4xl font-extrabold text-white flex items-center relative z-10 animate-slide-in drop-shadow-md">
                    <i className="fa fa-user-md mr-4 text-3xl"></i>
                    Edit Doctor Profile
                  </h1>
                </div>

                {/* Form */}
                <div className="p-8 sm:p-10">
                  <div className="space-y-10">
                    {/* Profile Picture */}
                    <div className="animate-fade-in">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center border-b-2 border-teal-200 dark:border-teal-700 pb-3">
                        <i className="fa fa-image mr-4 text-teal-600 dark:text-teal-400"></i>
                        Profile Picture
                      </h2>
                      <div className="flex flex-col items-center sm:items-start">
                        <div className="relative">
                          <img
                            src={preview}
                            alt="Doctor Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-teal-500 dark:border-teal-600 shadow-lg"
                          />
                          <label
                            htmlFor="profilePicture"
                            className="absolute bottom-0 right-0 bg-teal-500 dark:bg-teal-600 text-white rounded-full p-2 cursor-pointer hover:bg-teal-600 dark:hover:bg-teal-700 transition-all duration-300 ease-in-out"
                          >
                            <i className="fa fa-pen text-sm"></i>
                            <input
                              type="file"
                              id="profilePicture"
                              name="profilePicture"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>
                        </div>
                        {editingErrors.profilePicture && (
                          <p className="text-rose-500 text-sm mt-2 error-message flex items-center">
                            <i className="fa fa-exclamation-circle mr-1"></i>
                            {editingErrors.profilePicture}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Account Information */}
                    <div className="animate-fade-in-delay-1">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center border-b-2 border-teal-200 dark:border-teal-700 pb-3">
                        <i className="fa fa-user-circle mr-4 text-teal-600 dark:text-teal-400"></i>
                        Account Information
                      </h2>
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Email Address{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-envelope text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={credentials.email}
                              onChange={handleChange}
                              className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                editingErrors.email
                                  ? "border-rose-500"
                                  : "border-gray-200 dark:border-gray-700"
                              } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                              placeholder="e.g., john.doe@example.com"
                            />
                            {editingErrors.email && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.email}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="password"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Password <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-lock text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            <input
                              type="password"
                              id="password"
                              name="password"
                              value={credentials.password}
                              onChange={handleChange}
                              className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                editingErrors.password
                                  ? "border-rose-500"
                                  : "border-gray-200 dark:border-gray-700"
                              } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                              placeholder="••••••••"
                            />
                            {editingErrors.password && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.password}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="animate-fade-in-delay-2">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center border-b-2 border-teal-200 dark:border-teal-700 pb-3">
                        <i className="fa fa-id-card mr-4 text-teal-600 dark:text-teal-400"></i>
                        Personal Information
                      </h2>
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            First Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={credentials.firstName}
                            onChange={handleChange}
                            className={`px-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                              editingErrors.firstName
                                ? "border-rose-500"
                                : "border-gray-200 dark:border-gray-700"
                            } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600 capitalize`}
                            placeholder="e.g., John"
                          />
                          {editingErrors.firstName && (
                            <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                              <i className="fa fa-exclamation-circle mr-1"></i>
                              {editingErrors.firstName}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="lastName"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Last Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={credentials.lastName}
                            onChange={handleChange}
                            className={`px-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                              editingErrors.lastName
                                ? "border-rose-500"
                                : "border-gray-200 dark:border-gray-700"
                            } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600 capitalize`}
                            placeholder="e.g., Doe"
                          />
                          {editingErrors.lastName && (
                            <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                              <i className="fa fa-exclamation-circle mr-1"></i>
                              {editingErrors.lastName}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="phoneNumber"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Phone Number{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <div
                            className={`relative bg-gray-50 dark:bg-gray-800 rounded-xl border ${
                              editingErrors.phoneNumber
                                ? "border-rose-500"
                                : "border-gray-200 dark:border-gray-700"
                            } p-3 focus-within:ring-2 focus-within:ring-teal-500 dark:focus-within:ring-teal-400 focus-within:ring-opacity-50 transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                            tabIndex={0}
                          >
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-phone text-gray-400"></i>
                            </div>
                            <PhoneInput
                              international
                              defaultCountry="US"
                              value={phone}
                              placeholder="Enter phone number"
                              onChange={(value) => setPhone(value)}
                              className="w-full bg-transparent text-gray-800 dark:text-gray-100 focus:outline-none pl-8"
                              inputProps={{
                                id: "phoneNumber",
                                name: "phoneNumber",
                              }}
                            />
                          </div>
                          {editingErrors.phoneNumber && (
                            <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                              <i className="fa fa-exclamation-circle mr-1"></i>
                              {editingErrors.phoneNumber}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="address"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Address <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-map-marker-alt text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            <input
                              type="text"
                              id="address"
                              name="address"
                              value={credentials.address}
                              onChange={handleChange}
                              className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                editingErrors.address
                                  ? "border-rose-500"
                                  : "border-gray-200 dark:border-gray-700"
                              } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                              placeholder="e.g., 123 Main St"
                            />
                            {editingErrors.address && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.address}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Professional Information */}
                    <div className="animate-fade-in-delay-3">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center border-b-2 border-teal-200 dark:border-teal-700 pb-3">
                        <i className="fa fa-stethoscope mr-4 text-teal-600 dark:text-teal-400"></i>
                        Professional Information
                      </h2>
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                        <div>
                          <label
                            htmlFor="specialty_id"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Specialty <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-briefcase-medical text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            {specialties && (
                              <select
                                id="specialty_id"
                                name="specialty_id"
                                value={credentials.specialty_id}
                                onChange={handleChange}
                                className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                  editingErrors.specialty_id
                                    ? "border-rose-500"
                                    : "border-gray-200 dark:border-gray-700"
                                } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600 appearance-none cursor-pointer`}
                              >
                                <option value="" disabled>
                                  Select Specialty
                                </option>
                                {specialties.map((specialty, index) => (
                                  <option key={index} value={specialty.id}>
                                    {specialty.name}
                                  </option>
                                ))}
                              </select>
                            )}
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                              <svg
                                className="fill-current h-4 w-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                              </svg>
                            </div>
                            {editingErrors.specialty_id && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.specialty_id}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="licenseNumber"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            License Number{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-certificate text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            <input
                              type="text"
                              id="licenseNumber"
                              name="licenseNumber"
                              value={credentials.licenseNumber}
                              onChange={handleChange}
                              className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                editingErrors.licenseNumber
                                  ? "border-rose-500"
                                  : "border-gray-200 dark:border-gray-700"
                              } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                              placeholder="e.g., MED-12345"
                            />
                            {editingErrors.licenseNumber && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.licenseNumber}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="yearsExperience"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 transition-colors duration-300"
                          >
                            Years of Experience{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <i className="fa fa-calendar-alt text-gray-400 group-focus-within:text-teal-500 transition-colors duration-300"></i>
                            </div>
                            <input
                              type="number"
                              id="yearsExperience"
                              name="yearsExperience"
                              value={credentials.yearsExperience}
                              onChange={handleChange}
                              min="0"
                              max="70"
                              className={`pl-12 pr-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                                editingErrors.yearsExperience
                                  ? "border-rose-500"
                                  : "border-gray-200 dark:border-gray-700"
                              } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600`}
                              placeholder="e.g., 10"
                            />
                            {editingErrors.yearsExperience && (
                              <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                                <i className="fa fa-exclamation-circle mr-1"></i>
                                {editingErrors.yearsExperience}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Biography */}
                    <div className="animate-fade-in-delay-4">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center border-b-2 border-teal-200 dark:border-teal-700 pb-3">
                        <i className="fa fa-book-medical mr-4 text-teal-600 dark:text-teal-400"></i>
                        Biography
                      </h2>
                      <textarea
                        id="bio"
                        name="bio"
                        rows="6"
                        onChange={handleChange}
                        className={`px-4 py-3 w-full rounded-xl bg-gray-50 dark:bg-gray-800 border ${
                          editingErrors.bio
                            ? "border-rose-500"
                            : "border-gray-200 dark:border-gray-700"
                        } text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:border-transparent text-base transition-all duration-300 ease-in-out hover:border-teal-300 dark:hover:border-teal-600 resize-y`}
                        placeholder="Update professional biography..."
                      >
                        {credentials.bio}
                      </textarea>
                      {editingErrors.bio && (
                        <p className="text-rose-500 text-sm mt-1 error-message flex items-center">
                          <i className="fa fa-exclamation-circle mr-1"></i>
                          {editingErrors.bio}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="mt-12 animate-fade-in-delay-4">
                      <button
                        onClick={handleClick}
                        className="w-full flex justify-center items-center py-4 px-6 rounded-xl shadow-lg text-lg font-bold text-white bg-gradient-to-r from-teal-500 to-cyan-600 dark:from-teal-600 dark:to-cyan-700 hover:from-teal-600 hover:to-cyan-700 dark:hover:from-teal-700 dark:hover:to-cyan-800 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-teal-500/60 dark:focus:ring-teal-400/60 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
                      >
                        <i className="fa fa-save mr-3 text-xl"></i>
                        Update Doctor Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div>
          <p>NO doctor Found!</p>
        </div>
      )}
    </>
  );
}

export default EditDoctor;
