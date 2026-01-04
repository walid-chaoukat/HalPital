/**
 * Mock Data Service
 * Centralized service for loading and managing mock data
 * Replaces all backend API calls with local JSON data
 */

import usersData from './users.json';
import specialtiesData from './specialties.json';
import appointmentsData from './appointments.json';
import requestsData from './requests.json';
import statsData from './stats.json';

// Simulate network delay for realistic behavior
const delay = (ms = 100) => new Promise(resolve => setTimeout(resolve, ms));

// ============== AUTH MOCK FUNCTIONS ==============

// Mock user session storage key
const SESSION_KEY = 'mockUser';

/**
 * Get current logged-in user from session
 */
export const getMockUser = async () => {
  await delay(50);
  const stored = localStorage.getItem(SESSION_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return null;
};

/**
 * Mock login - validates against mock users
 */
export const mockLogin = async (credentials) => {
  await delay(150);
  const { email, password } = credentials;
  
  // Check all user types
  const allUsers = [
    usersData.admin,
    ...usersData.doctors,
    ...usersData.patients
  ];
  
  const user = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return { 
      status: 422, 
      errors: { email: ['The provided credentials are incorrect.'] }
    };
  }
  
  // For mock purposes, accept any password with at least 4 chars
  if (!password || password.length < 4) {
    return { 
      status: 422, 
      errors: { password: ['The password must be at least 4 characters.'] }
    };
  }
  
  // Store user in session
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  
  return { status: 200, user };
};

/**
 * Mock logout
 */
export const mockLogout = async () => {
  await delay(50);
  localStorage.removeItem(SESSION_KEY);
  return { status: 200 };
};

/**
 * Mock signup - adds user to session (doesn't persist to JSON)
 */
export const mockSignup = async (credentials) => {
  await delay(200);
  const { email, firstName, lastName, password, password_confirmation, birthDate, gender } = credentials;
  
  const errors = {};
  
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ['Please provide a valid email address.'];
  }
  if (!firstName || firstName.length < 2) {
    errors.firstName = ['First name must be at least 2 characters.'];
  }
  if (!lastName || lastName.length < 2) {
    errors.lastName = ['Last name must be at least 2 characters.'];
  }
  if (!password || password.length < 5) {
    errors.password = ['Password must be at least 5 characters.'];
  }
  if (password !== password_confirmation) {
    errors.password_confirmation = ['Passwords do not match.'];
  }
  
  if (Object.keys(errors).length > 0) {
    return { status: 422, errors };
  }
  
  // Create new mock user
  const newUser = {
    id: Date.now(),
    email,
    role_id: 1, // Patient
    patient: {
      id: Date.now(),
      firstName,
      lastName,
      birthDate,
      gender,
      user_id: Date.now()
    },
    profile: {
      id: Date.now(),
      profilePicture: 'https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg',
      bio: null,
      phoneNumber: null,
      address: null,
      user_id: Date.now()
    }
  };
  
  localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  return { status: 200, user: newUser };
};

/**
 * Mock forgot password
 */
export const mockForgotPassword = async (credentials) => {
  await delay(150);
  const { email } = credentials;
  
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 422, errors: { email: ['Please provide a valid email address.'] }};
  }
  
  return { status: 200, status: 'Password reset link sent!' };
};

/**
 * Mock reset password
 */
export const mockResetPassword = async () => {
  await delay(150);
  return { status: 200, message: 'Password has been reset successfully.' };
};

// ============== DOCTOR MOCK FUNCTIONS ==============

/**
 * Get all doctors
 */
export const getMockDoctors = async () => {
  await delay(100);
  return { users: usersData.doctors };
};

/**
 * Get doctor by ID
 */
export const getMockDoctorById = async (id) => {
  await delay(100);
  const doctor = usersData.doctors.find(d => d.id === parseInt(id));
  return { user: doctor || null };
};

/**
 * Get all specialties
 */
export const getMockSpecialties = async () => {
  await delay(50);
  return { specialties: specialtiesData };
};

// ============== USER MOCK FUNCTIONS ==============

/**
 * Get user by ID (patient or doctor)
 */
export const getMockUserById = async (id) => {
  await delay(100);
  const userId = parseInt(id);
  
  // Check admin
  if (usersData.admin.id === userId) {
    return { user: usersData.admin };
  }
  
  // Check doctors
  const doctor = usersData.doctors.find(d => d.id === userId);
  if (doctor) return { user: doctor };
  
  // Check patients
  const patient = usersData.patients.find(p => p.id === userId);
  if (patient) return { user: patient };
  
  return { user: null };
};

// ============== APPOINTMENT MOCK FUNCTIONS ==============

/**
 * Get appointments for a user (patient)
 */
export const getMockAppointments = async (userId) => {
  await delay(100);
  const userAppointments = appointmentsData.filter(
    a => a.patient_id === parseInt(userId) && a.status === 'scheduled'
  );
  return { appointments: userAppointments };
};

/**
 * Get appointments for a doctor
 */
export const getMockDoctorAppointments = async (doctorId) => {
  await delay(100);
  const doctorAppts = appointmentsData.filter(
    a => a.doctor_id === parseInt(doctorId)
  );
  return { appointments: doctorAppts };
};

// ============== REQUEST MOCK FUNCTIONS ==============

/**
 * Get all pending requests (admin)
 */
export const getMockRequests = async () => {
  await delay(100);
  return { requests: requestsData };
};

/**
 * Get requests for a specific doctor
 */
export const getMockDoctorRequests = async (doctorId) => {
  await delay(100);
  const doctorReqs = requestsData.filter(
    r => r.doctor_id === parseInt(doctorId)
  );
  return { requests: doctorReqs };
};

/**
 * Create appointment request
 */
export const mockCreateRequest = async (doctorId) => {
  await delay(150);
  // In mock mode, just return success
  return { status: 200, message: 'Request sent successfully' };
};

// ============== ADMIN MOCK FUNCTIONS ==============

/**
 * Get admin dashboard stats
 */
// Helper to map flat appointment to nested structure using user lookup
const mapAppointment = (a) => {
  const patientUser = usersData.patients.find(p => p.id === a.patient_id) || 
                     usersData.doctors.find(d => d.id === a.patient_id); // Fallback search
  const doctorUser = usersData.doctors.find(d => d.id === a.doctor_id);

  return {
    ...a,
    patientInfos: {
      patient: {
        id: a.patient_id,
        firstName: patientUser?.patient?.firstName || a.patientFirstName || a.firstName || "Unknown",
        lastName: patientUser?.patient?.lastName || a.patientLastName || a.lastName || "Patient",
        gender: patientUser?.patient?.gender || "Not specified",
        birthDate: patientUser?.patient?.birthDate || a.birthDate || "1990-01-01",
        created_at: a.created_at || patientUser?.patient?.created_at || new Date().toISOString()
      },
      profile: {
        profilePicture: patientUser?.profile?.profilePicture || a.patientProfilePicture || "/default-profile.png",
        phoneNumber: patientUser?.profile?.phoneNumber || "",
        address: patientUser?.profile?.address || ""
      },
      email: patientUser?.email || "patient@example.com"
    },
    doctorInfos: {
      doctor: {
        id: a.doctor_id,
        firstName: doctorUser?.doctor?.firstName || a.doctorFirstName || a.firstName || "Unknown",
        lastName: doctorUser?.doctor?.lastName || a.doctorLastName || a.lastName || "Doctor",
        specialty: { name: doctorUser?.doctor?.specialty?.name || a.specialty || "General" },
        yearsExperience: doctorUser?.doctor?.yearsExperience || 5,
        licenseNumber: doctorUser?.doctor?.licenseNumber || "LIC123456"
      },
      profile: {
        profilePicture: doctorUser?.profile?.profilePicture || a.doctorProfilePicture || a.profilePicture || "/default-doctor.png"
      },
      email: doctorUser?.email || "doctor@example.com"
    }
  };
};

/**
 * Get admin dashboard stats
 */
export const getMockStats = async () => {
  await delay(100);
  
  return {
    stats: statsData.stats,
    doctorsCount: statsData.doctorsCount,
    patientsCount: statsData.patientsCount,
    todayAppointments: statsData.todayAppointments,
    todayInscriptions: statsData.todayInscriptions,
    allAppointmentsCount: statsData.allAppointments,
    pendingRequests: requestsData.map(mapAppointment),
    canceledAppointments: appointmentsData.filter(a => a.status === 'canceled').map(mapAppointment),
    scheduledAppointments: appointmentsData.filter(a => a.status === 'scheduled').map(mapAppointment),
    doctors: usersData.doctors,
    patients: usersData.patients,
    specialties: specialtiesData
  };
};

/**
 * Get doctor specific dashboard stats
 */
export const getMockDoctorStats = async (userId) => {
  await delay(150);
  
  // Find doctor by user_id
  const doctorUser = usersData.doctors.find(d => d.id === userId || d.doctor.user_id === userId);
  const doctorId = doctorUser?.doctor?.id || 1;

  const doctorAppointments = appointmentsData.filter(a => a.doctor_id === doctorId);
  const doctorRequests = requestsData.filter(r => r.doctor_id === doctorId);

  const today = new Date().toISOString().split('T')[0];
  const todayApts = doctorAppointments.filter(a => a.appointmentDate.startsWith(today));
  
  const uniquePatients = new Set([
      ...doctorAppointments.map(a => a.patient_id),
      ...doctorRequests.map(r => r.patient_id)
  ]);

  return {
    stats: {
      totalPatients: uniquePatients.size,
      todayAppointments: todayApts.length,
      completedAppointments: doctorAppointments.filter(a => a.status === 'completed').length,
      pendingRequests: doctorRequests.filter(r => r.status === 'pending').length
    },
    upcomingAppointments: doctorAppointments
        .filter(a => a.status === 'scheduled' && a.appointmentDate >= today)
        .sort((a, b) => a.appointmentDate.localeCompare(b.appointmentDate))
        .slice(0, 5)
        .map(mapAppointment),
    recentRequests: doctorRequests
        .filter(r => r.status === 'pending')
        .sort((a, b) => b.created_at.localeCompare(a.created_at))
        .slice(0, 5)
        .map(mapAppointment)
  };
};

/**
 * Mock approve request
 */
export const mockApproveRequest = async () => {
  await delay(150);
  return { status: 200, message: 'Request approved' };
};

/**
 * Mock reject/delete request
 */
export const mockRejectRequest = async () => {
  await delay(100);
  return { status: 200, message: 'Request rejected' };
};

/**
 * Mock delete doctor
 */
export const mockDeleteDoctor = async () => {
  await delay(100);
  return { status: 200, message: 'Doctor deleted' };
};

/**
 * Mock add doctor
 */
export const mockAddDoctor = async (formData) => {
  await delay(200);
  // For mock, just return success
  return { status: 200, message: 'Doctor added successfully' };
};

/**
 * Mock update doctor
 */
export const mockUpdateDoctor = async () => {
  await delay(150);
  return { status: 200, message: 'Doctor updated successfully' };
};

/**
 * Mock update profile
 */
export const mockUpdateProfile = async () => {
  await delay(150);
  return { status: 200, message: 'Profile updated successfully' };
};

/**
 * Mock accept request (from doctor side)
 */
export const mockAcceptDoctorRequest = async () => {
  await delay(150);
  return { status: 200, message: 'Request accepted' };
};

/**
 * Mock decline request (from doctor side)
 */
export const mockDeclineDoctorRequest = async () => {
  await delay(100);
  return { status: 200, message: 'Request declined' };
};

// Export all data for direct access if needed
export const mockData = {
  users: usersData,
  specialties: specialtiesData,
  appointments: appointmentsData,
  requests: requestsData,
  stats: statsData
};
