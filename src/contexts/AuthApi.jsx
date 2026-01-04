import React, { useContext, useEffect, useState } from "react";
// MOCK: Removed Cookies import - not needed for mock auth
// import Cookies from "js-cookie";
// MOCK: Removed domain import - using mock data instead
// import domain from "../backend/domain";
import { useLocation, useNavigate } from "react-router-dom";
// MOCK: Removed toast import - keeping for UI feedback
// import { toast } from "react-toastify";
import { showToast } from "../ui/Toast";
import { Loader } from "lucide-react";
import { useAppContext } from "./AppApi";
import { useTranslation } from "react-i18next";

// MOCK: Import mock data functions
import { 
  getMockUser, 
  mockLogin, 
  mockLogout, 
  mockSignup, 
  mockForgotPassword, 
  mockResetPassword 
} from "../data/mockData";

const AuthContext = React.createContext();

function AuthApi({ children }) {
  const { themeToggle } = useAppContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLogged, setIsLogged] = useState(false);
  const [userInfos, setUserInfos] = useState(null);
  const [loading, setLoading] = useState(true);
  const baseLogin = {
    email: "",
    password: "",
  };

  const baseSignup = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password_confirmation: "",
    birthDate: "",
    gender: "",
  };
  const baseEmail = {
    email: "",
  };
  const baseReset = {
    password: "",
    password_confirmation: "",
  };

  const [loginErrors, setLoginErrors] = useState(baseLogin);
  const [loginLoading, setLoginLoading] = useState(null);

  const [logoutLoading, setLogoutLoading] = useState(null);

  const [signupErrors, setSignupErrors] = useState(baseSignup);
  const [signupLoading, setSignupLoading] = useState(null);

  const [emailErrors, setEmailErrors] = useState(baseEmail);
  const [emailSuccess, setEmailSuccess] = useState("");
  const [emailLoading, setEmailLoading] = useState(null);

  const [resetErrors, setResetErrors] = useState(baseReset);
  const [resetLoading, setResetLoading] = useState(null);

  // MOCK: Removed getCsrfToken - not needed for mock
  const getCsrfToken = async () => {
    // MOCK: No-op, kept for API compatibility
    return Promise.resolve();
  };

  // MOCK: User function now uses mock data
  const user = async () => {
    try {
      const mockUser = await getMockUser();
      if (mockUser) {
        setIsLogged(true);
        setUserInfos(mockUser);
      } else {
        setIsLogged(false);
        setUserInfos(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const location = useLocation();
  const from = location?.state?.from?.pathname || "/";

  useEffect(() => {
    user();
  }, []);

  // MOCK: Login function now uses mock data
  const login = async (credentials) => {
    setLoginLoading(true);
    try {
      const result = await mockLogin(credentials);

      if (result.status === 422) {
        setLoginErrors(result.errors);
        setIsLogged(false);
        setUserInfos(null);
      }
      if (result.status === 200) {
        setIsLogged(true);
        setUserInfos(result.user);
        console.log(from);

        if (result.user.role_id === 2) {
          navigate("/doctor");
          return;
        } else if (result.user.role_id === 3) {
          navigate("/admin");
          return;
        } else if (result.user.role_id === 1) {
          navigate(from, { replace: true });
          return;
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoginLoading(false);
    }
  };

  // MOCK: Logout function now uses mock data
  const logout = async () => {
    setLogoutLoading(true);
    try {
      await mockLogout();
      setIsLogged(false);
      setUserInfos(null);
      navigate("/login");
    } catch (err) {
      console.error(err);
    } finally {
      setLogoutLoading(false);
    }
  };

  // MOCK: Signup function now uses mock data
  const signup = async (credentials) => {
    setSignupLoading(true);
    try {
      const result = await mockSignup(credentials);
      
      if (result.status === 422) {
        setSignupErrors(result.errors);
        setIsLogged(false);
        setUserInfos(null);
      }
      if (result.status === 200) {
        setIsLogged(true);
        setUserInfos(result.user);
        navigate("/appointments");
      } else {
        setIsLogged(false);
        setUserInfos(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSignupLoading(false);
    }
  };

  // MOCK: Email function now uses mock data
  const email = async (credentials) => {
    setEmailLoading(true);
    try {
      const result = await mockForgotPassword(credentials);
      
      if (result.status === 422) {
        setEmailErrors(result.errors);
      }
      if (result.status === 200) {
        setEmailSuccess("Password reset link sent to your email!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEmailLoading(false);
    }
  };

  // MOCK: Reset function now uses mock data
  const reset = async (credentials) => {
    setResetLoading(true);
    try {
      const result = await mockResetPassword(credentials);
      
      if (result.status === 200) {
        showToast(
          "success",
          t("password.notifications.title"),
          t("password.notifications.success", { message: result.message })
        );
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isLogged,
        userInfos,
        baseLogin,
        loginErrors,
        setLoginErrors,
        loginLoading,
        login,
        user,
        logout,
        logoutLoading,
        baseSignup,
        signup,
        signupErrors,
        setSignupErrors,
        signupLoading,
        baseEmail,
        email,
        emailErrors,
        setEmailErrors,
        emailSuccess,
        setEmailSuccess,
        emailLoading,
        baseReset,
        reset,
        resetErrors,
        setResetErrors,
        resetLoading,
        getCsrfToken,
        loading,
      }}
    >
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-[#e9e9e7] dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950">
          <div className="flex flex-col items-center space-y-4">
            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium animate-pulse">
              <l-cardio
                size="55"
                stroke="4"
                speed="1.5"
                color={themeToggle ? "white" : "black"}
              />
            </p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
export default AuthApi;
