import React, { useEffect, useState } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { Link, useNavigate, useParams } from "react-router-dom";
import "react-phone-number-input/style.css";
// MOCK: Removed Cookies import - not needed for mock
// import Cookies from "js-cookie";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
// MOCK: Removed domain import - using direct URLs from mock data
// import domain from "../backend/domain";
import AOS from "aos";
import { useTranslation } from "react-i18next";
import { mockUpdateProfile, getMockUserById } from "../data/mockData";

function EditProfile() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { themeToggle } = useAppContext();
  const { userInfos, getCsrfToken } = useAuthContext();
  const base = {
    profilePicture: "",
    bio: "",
    phoneNumber: "",
    address: "",
  };
  const navigate = useNavigate();
  const submit = React.createRef();
  const [phone, setPhone] = useState("");
  const [credentials, setCredentials] = useState(base);
  const [errors, setErrors] = useState(base);
  const [loading, setLoading] = useState(null);
  const [preview, setPreview] = useState(
    "https://i.pinimg.com/736x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
  );

  // Initialize AOS animations
  useEffect(() => {
    if (typeof AOS !== "undefined") {
      AOS.init({
        once: true,
        duration: 800,
        easing: "ease-out",
      });
    }
  }, []);

  // Load user profile data
  useEffect(() => {
    const fetchUser = async () => {
      let targetUser = null;
      if (id) {
        // If ID is provided in URL, fetch that user (admin mode)
        const response = await getMockUserById(id);
        targetUser = response.user;
      } else if (userInfos) {
        // Otherwise use the currently logged-in user
        targetUser = userInfos;
      }

      if (targetUser && targetUser.profile) {
        setPreview(targetUser.profile.profilePicture);
        setCredentials({
          ...credentials,
          bio: targetUser.profile.bio || "",
          phoneNumber: targetUser.profile.phoneNumber || "",
          address: targetUser.profile.address || "",
        });
        setPhone(targetUser.profile.phoneNumber || "");
      }
    };

    fetchUser();
  }, [id, userInfos, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCredentials({ ...credentials, profilePicture: file });
    if (file) {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onloadend = () => {
        setPreview(fileReader.result);
      };
    }
  };

  const handelKeyPressing = (e) => {
    if (e.key === "Enter") {
      submit.current?.click();
    }
  };

  const isFileImage = (file) => {
    return file && file.type.startsWith("image/");
  };

  const updateProfile = async () => {
    const formData = new FormData();
    if (credentials.profilePicture) {
      formData.append("profilePicture", credentials.profilePicture);
    }
    if (credentials.bio) {
      formData.append("bio", credentials.bio);
    }
    if (credentials.phoneNumber) {
      formData.append("phoneNumber", credentials.phoneNumber);
    }
    if (credentials.address) {
      formData.append("address", credentials.address);
    }
    setLoading(true);
    try {
      getCsrfToken();
      // MOCK: Using mock function instead of backend fetch
      await mockUpdateProfile();
      navigate(`/profile/${userInfos.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    setErrors(base);
    const newErrors = {};

    if (
      credentials.profilePicture &&
      !isFileImage(credentials.profilePicture)
    ) {
      newErrors.profilePicture = t("edit_profile.errors.profile_picture");
    }
    if (credentials.bio && credentials.bio.trim().length < 1) {
      newErrors.bio = t("edit_profile.errors.bio");
    }
    if (phone && phone.trim() !== "") {
      if (!isValidPhoneNumber(phone)) {
        newErrors.phoneNumber = t("edit_profile.errors.phone_number");
      }
    }
    if (
      credentials.address &&
      !/^[a-zA-Z0-9\s,'-]{5,100}$/.test(credentials.address)
    ) {
      newErrors.address = t("edit_profile.errors.address");
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setCredentials((prev) => ({ ...prev, phoneNumber: phone }));
    updateProfile();
  };

  return (
    <>
      <style>
        {`
          .react-phone-number-input {
            display: flex;
            align-items: center;
            width: 100%;
          }
          .react-phone-number-input input {
            background-color: transparent !important;
            outline: none !important;
            color: inherit !important;
            border: none !important;
            flex: 1;
          }
          .react-phone-number-input__country {
            background-color: #f8fafc !important;
            color: #1e293b !important;
            border: 1px solid #e2e8f0 !important;
            border-radius: 0.75rem !important;
          }
          .react-phone-number-input__country--native option {
            background-color: #f8fafc !important;
            color: #1e293b !important;
          }
          @media (prefers-color-scheme: dark) {
            .react-phone-number-input__country {
              background-color: #1e293b !important;
              color: #f1f5f9 !important;
              border: 1px solid #475569 !important;
            }
            .react-phone-number-input__country--native option {
              background-color: #1e293b !important;
              color: #f1f5f9 !important;
            }
          }
        `}
      </style>
      <div className="flex justify-center items-center px-4 py-10">
        <div
          className="w-full max-w-3xl"
          data-aos="fade-up"
          data-aos-duration="400"
        >
          <div className="relative mx-auto">
            {/* Main card */}
            <div className="relative max-w-2xl mx-auto overflow-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 transition-shadow duration-300 hover:shadow-2xl">
              {/* Header section with gradient background */}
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
                <h2
                  className="absolute bottom-6 left-8 text-2xl font-bold text-white"
                  data-aos="fade-right"
                >
                  {t("edit_profile.header.title")}
                </h2>
              </div>

              {/* Profile image */}
              <div className="relative -mt-24 text-center px-6">
                <div
                  className="inline-block"
                  data-aos="zoom-in"
                  data-aos-delay="100"
                >
                  <div className="relative p-1 bg-white dark:bg-slate-800 rounded-full transition-transform hover:scale-105 duration-300">
                    <img
                      src={preview}
                      alt={t("edit_profile.form.profile_picture_alt")}
                      className="w-36 h-36 object-cover rounded-full border-2 border-teal-500 dark:border-teal-400"
                    />
                    <label
                      htmlFor="profilePicture"
                      className="absolute bottom-2 right-2 p-2 rounded-full bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 shadow-md text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer transition-all duration-200"
                    >
                      <i className="fa-solid fa-camera w-5 h-5"></i>
                    </label>
                    <input
                      type="file"
                      id="profilePicture"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
                {errors.profilePicture && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">
                    {errors.profilePicture}
                  </p>
                )}
              </div>

              {/* Profile content */}
              <div className="px-8 py-8 pt-4">
                <div
                  className="space-y-6 mt-4"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  {/* Bio */}
                  <div>
                    <label
                      htmlFor="bio"
                      className="block text-sm uppercase text-teal-600 dark:text-teal-400 font-semibold tracking-wider mb-2"
                    >
                      {t("edit_profile.form.bio_label")}
                    </label>
                    <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700">
                      <textarea
                        id="bio"
                        name="bio"
                        rows="4"
                        value={credentials.bio}
                        onChange={handleChange}
                        onKeyPress={handelKeyPressing}
                        className="w-full px-4 py-3 bg-transparent border-0 focus:ring-0 text-slate-700 dark:text-slate-200 focus:outline-none rounded-xl"
                        placeholder={t("edit_profile.form.bio_placeholder")}
                      />
                    </div>
                    {errors.bio && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">
                        {errors.bio}
                      </p>
                    )}
                  </div>

                  {/* Professional details for doctors */}
                  {userInfos?.role_id === 2 && (
                    <div className="space-y-6">
                      <h2 className="text-sm uppercase text-teal-600 dark:text-teal-400 font-semibold tracking-wider">
                        {t("edit_profile.form.professional_info")}
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="licenseNumber"
                            className="block text-sm text-slate-600 dark:text-slate-400 mb-2"
                          >
                            {t("edit_profile.form.license_number_label")}
                          </label>
                          <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700">
                            <input
                              type="text"
                              id="licenseNumber"
                              name="licenseNumber"
                              className="w-full px-4 py-3 bg-transparent border-0 focus:ring-0 text-slate-700 dark:text-slate-200 focus:outline-none rounded-xl"
                              placeholder={t(
                                "edit_profile.form.license_number_placeholder"
                              )}
                              onChange={handleChange}
                              onKeyPress={handelKeyPressing}
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="experience"
                            className="block text-sm text-slate-600 dark:text-slate-400 mb-2"
                          >
                            {t("edit_profile.form.experience_label")}
                          </label>
                          <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700">
                            <input
                              type="number"
                              id="experience"
                              name="experience"
                              min="0"
                              className="w-full px-4 py-3 bg-transparent border-0 focus:ring-0 text-slate-700 dark:text-slate-200 focus:outline-none rounded-xl"
                              placeholder={t(
                                "edit_profile.form.experience_placeholder"
                              )}
                              onChange={handleChange}
                              onKeyPress={handelKeyPressing}
                            />
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className="flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400">
                                <i className="fa-solid fa-clock w-5 h-5"></i>
                              </div>
                              <span className="font-medium text-slate-700 dark:text-slate-200">
                                {t("edit_profile.form.availability_label")}
                              </span>
                            </div>
                            <div className="relative">
                              <input
                                type="checkbox"
                                className="sr-only"
                                id="availability"
                              />
                              <div className="block bg-slate-300 dark:bg-slate-600 w-14 h-8 rounded-full"></div>
                              <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition"></div>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Contact Information */}
                  <div className="space-y-6">
                    <h2 className="text-sm uppercase text-teal-600 dark:text-teal-400 font-semibold tracking-wider">
                      {t("edit_profile.form.contact_info")}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm text-slate-600 dark:text-slate-400 mb-2"
                        >
                          {t("edit_profile.form.phone_label")}
                        </label>
                        <div
                          className="bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700 p-3 focus-within:ring-2 focus-within:ring-teal-500 dark:focus-within:ring-teal-400 focus-within:ring-opacity-50 transition-all duration-200"
                          tabIndex={0}
                        >
                          <PhoneInput
                            international
                            defaultCountry="US"
                            value={phone}
                            onChange={setPhone}
                            onFocus={(e) =>
                              (e.target.style.cssText = "outline:0px;")
                            }
                            placeholder={t(
                              "edit_profile.form.phone_placeholder"
                            )}
                            className="w-full bg-transparent text-slate-700 dark:text-slate-200 focus:outline-none"
                            inputProps={{
                              id: "phone",
                              name: "phone",
                              onKeyPress: handelKeyPressing,
                            }}
                          />
                        </div>
                        {errors.phoneNumber && (
                          <p className="mt-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">
                            {errors.phoneNumber}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="address"
                          className="block text-sm text-slate-600 dark:text-slate-400 mb-2"
                        >
                          {t("edit_profile.form.address_label")}
                        </label>
                        <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-700">
                          <input
                            type="text"
                            id="address"
                            name="address"
                            value={credentials.address}
                            onChange={handleChange}
                            onKeyPress={handelKeyPressing}
                            className="w-full px-4 py-3 bg-transparent border-0 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all duration-200 rounded-xl text-slate-700 dark:text-slate-200"
                            placeholder={t(
                              "edit_profile.form.address_placeholder"
                            )}
                          />
                        </div>
                        {errors.address && (
                          <p className="mt-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg">
                            {errors.address}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div
                  className="flex flex-col sm:flex-row gap-4 mt-8"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <Link
                    to={
                      userInfos?.role_id == 1
                        ? `/profile/${userInfos?.id}`
                        : userInfos?.role_id == 2 
                        ? `/doctor/profile/${userInfos?.id}`
                        : "/"
                    }
                    className="flex-1"
                  >
                    <button className="w-full py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
                      <i className="fa-solid fa-arrow-left w-5 h-5"></i>
                      {t("edit_profile.buttons.cancel")}
                    </button>
                  </Link>
                  <button
                    ref={submit}
                    onClick={handleClick}
                    className="flex-1 py-3 bg-gradient-to-r from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <i className="fa-solid fa-floppy-disk w-5 h-5"></i>
                        {t("edit_profile.buttons.save")}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EditProfile;
