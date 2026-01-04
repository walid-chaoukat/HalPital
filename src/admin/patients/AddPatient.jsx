import React, { useState } from "react";
import { useAdminContext } from "../../contexts/AdminContext";
import { useNavigate } from "react-router-dom";
import { showToast } from "../../ui/Toast";

const AddPatient = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    birthDate: "",
    gender: "male",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // MOCK: Simulate adding a patient
      await new Promise(resolve => setTimeout(resolve, 1000));
      showToast("success", "Success", "Patient added successfully (Mock)");
      navigate("/admin/patients");
    } catch (err) {
      console.error(err);
      showToast("error", "Error", "Failed to add patient");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl mt-10">
      <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Add New Patient</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">First Name</label>
            <input
              type="text"
              name="firstName"
              required
              className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Last Name</label>
            <input
              type="text"
              name="lastName"
              required
              className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
          <input
            type="password"
            name="password"
            required
            className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Birth Date</label>
            <input
              type="date"
              name="birthDate"
              required
              className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Gender</label>
            <select
              name="gender"
              className="w-full px-4 py-2 rounded-lg border dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Patient"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPatient;
