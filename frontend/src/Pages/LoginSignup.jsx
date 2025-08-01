import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Eye, EyeOff, User, Mail, Lock, Sparkles } from "lucide-react";

// Validation Schema
const schema = yup.object().shape({
  username: yup.string().when("state", {
    is: "Sign Up",
    then: yup.string().required("Username is required"),
  }),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9])/,
      "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character."
    )
    .required("Password is required"),
});

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { state },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    if (state === "Login") {
      await handleAuthRequest(data, "login");
    } else {
      await handleAuthRequest(data, "signup");
    }
    setLoading(false);
  };

  const handleAuthRequest = async (data, action) => {
    const url =
      action === "login"
        ? "http://localhost:4005/api/auth/login"
        : "http://localhost:4005/api/auth/signup";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });

      const responseData = await response.json();

      if (response.ok) {
        const { accessToken } = responseData;
        console.log("Authentication successful!", { accessToken });
        alert(`${action === "login" ? "Login" : "Signup"} Successful!`);
        setTimeout(() => console.log("Redirecting to home..."), 1500);
      } else {
        if (responseData.errors) {
          const errorMessages = responseData.errors
            .map((err) => err.msg)
            .join("\n");
          alert(errorMessages);
        } else {
          alert(responseData.message || `${action} failed`);
        }
      }
    } catch (error) {
      console.error(`${action} Error:`, error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <style jsx>{`
        .loginsignup {
          width: 100%;
          height: 100vh;
          background: linear-gradient(
            135deg,
            #d1fae5 0%,
            #a7f3d0 25%,
            #6ee7b7 50%,
            #34d399 75%,
            #10b981 100%
          );
          padding-top: 100px;
          position: relative;
          overflow: hidden;
        }

        .loginsignup::before {
          content: "";
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            circle,
            rgba(16, 185, 129, 0.1) 0%,
            transparent 70%
          );
          animation: float 6s ease-in-out infinite;
        }

        .loginsignup::after {
          content: "";
          position: absolute;
          bottom: -50%;
          left: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(
            circle,
            rgba(52, 211, 153, 0.1) 0%,
            transparent 70%
          );
          animation: float 8s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        .loginsignup-container {
          width: 580px;
          height: auto;
          min-height: 600px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          margin: auto;
          padding: 40px 60px;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25),
            0 0 0 1px rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          position: relative;
          z-index: 10;
        }

        .loginsignup-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(
            90deg,
            #10b981,
            #34d399,
            #6ee7b7,
            #34d399,
            #10b981
          );
          border-radius: 24px 24px 0 0;
        }

        .loginsignup-container h1 {
          margin: 20px 0px;
          background: linear-gradient(135deg, #065f46, #059669, #10b981);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 36px;
          font-weight: 700;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .header-icon {
          color: #10b981;
          filter: drop-shadow(0 2px 4px rgba(16, 185, 129, 0.3));
        }

        .loginsignup-fields {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-top: 30px;
        }

        .input-wrapper {
          position: relative;
        }

        .loginsignup-fields input {
          height: 72px;
          width: calc(100% - 1px);
          padding-left: 56px;
          padding-right: 56px;
          border: 2px solid #d1fae5;
          outline: none;
          color: #065f46;
          font-size: 18px;
          border-radius: 16px;
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-weight: 500;
          box-sizing: border-box;
        }

        .loginsignup-fields input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1),
            0 8px 16px -4px rgba(16, 185, 129, 0.2);
          transform: translateY(-2px);
        }

        .loginsignup-fields input::placeholder {
          color: #6ee7b7;
          font-weight: 400;
        }

        .input-icon {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #10b981;
          z-index: 1;
        }

        .password-toggle {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #10b981;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 1;
        }

        .password-toggle:hover {
          color: #059669;
          transform: translateY(-50%) scale(1.1);
        }

        .error-message {
          color: #dc2626;
          font-size: 14px;
          margin-top: 8px;
          margin-left: 4px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .loginsignup-container button {
          width: 100%;
          height: 72px;
          color: white;
          background: linear-gradient(135deg, #059669, #10b981, #34d399);
          background-size: 200% 200%;
          margin-top: 30px;
          border: none;
          font-size: 24px;
          font-weight: 600;
          cursor: pointer;
          border-radius: 16px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 20px -8px rgba(16, 185, 129, 0.4),
            0 0 0 1px rgba(16, 185, 129, 0.1);
          position: relative;
          overflow: hidden;
        }

        .loginsignup-container button:hover:not(:disabled) {
          background-position: 100% 0;
          transform: translateY(-2px);
          box-shadow: 0 20px 25px -8px rgba(16, 185, 129, 0.4),
            0 0 0 1px rgba(16, 185, 129, 0.2);
        }

        .loginsignup-container button:active:not(:disabled) {
          transform: translateY(0px);
        }

        .loginsignup-container button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .loading-spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-right: 8px;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .loginsignup-login {
          margin-top: 32px;
          color: #065f46;
          font-size: 18px;
          font-weight: 500;
          text-align: center;
        }

        .loginsignup-login span {
          color: #10b981;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
          border-bottom: 2px solid transparent;
        }

        .loginsignup-login span:hover {
          color: #059669;
          border-bottom-color: #059669;
        }

        .loginsignup-agree {
          display: flex;
          align-items: flex-start;
          margin-top: 25px;
          gap: 16px;
          color: #065f46;
          font-size: 16px;
          font-weight: 500;
          padding: 20px;
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border-radius: 16px;
          border: 2px solid #d1fae5;
        }

        .loginsignup-agree input[type="checkbox"] {
          width: 20px;
          height: 20px;
          margin: 0;
          accent-color: #10b981;
          cursor: pointer;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .terms-links {
          color: #10b981;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .terms-links:hover {
          border-bottom-color: #10b981;
        }

        @media (max-width: 1280px) {
          .loginsignup {
            padding-top: 50px;
          }
          .loginsignup-container {
            width: auto;
            max-width: 500px;
            min-height: 500px;
          }
          .loginsignup-container h1 {
            margin: 10px 0px;
            font-size: 32px;
          }
          .loginsignup-fields {
            gap: 20px;
            margin-top: 20px;
          }
          .loginsignup-fields input {
            height: 65px;
            width: calc(100% - 100px);
            padding-left: 50px;
            padding-right: 50px;
            box-sizing: border-box;
          }
          .loginsignup-container button {
            width: 100%;
          }
          .loginsignup-login {
            font-size: 16px;
          }
          .loginsignup-agree {
            font-size: 14px;
            gap: 12px;
          }
        }

        @media (max-width: 800px) {
          .loginsignup-container {
            padding: 20px 30px;
            margin: 20px;
            width: calc(100% - 40px);
          }
          .loginsignup-container h1 {
            font-size: 28px;
          }
          .loginsignup-fields {
            margin-top: 20px;
          }
          .loginsignup-fields input {
            height: 56px;
            font-size: 16px;
            width: calc(100% - 88px);
            padding-left: 44px;
            padding-right: 44px;
            box-sizing: border-box;
          }
          .input-icon {
            left: 14px;
          }
          .password-toggle {
            right: 14px;
          }
          .loginsignup-container button {
            height: 56px;
            font-size: 18px;
          }
          .loginsignup-login {
            font-size: 16px;
          }
          .loginsignup-agree {
            font-size: 14px;
            padding: 16px;
          }
        }
      `}</style>

      <div className="loginsignup">
        <div className="loginsignup-container">
          <h1>
            <Sparkles className="header-icon" size={32} />
            {state}
          </h1>

          <div className="loginsignup-fields">
            {/* Username Field (Only for Sign Up) */}
            {state === "Sign Up" && (
              <div>
                <div className="input-wrapper">
                  <User className="input-icon" size={20} />
                  <input
                    type="text"
                    {...register("username")}
                    placeholder="Your Name"
                  />
                </div>
                {errors.username && (
                  <p className="error-message">⚠️ {errors.username.message}</p>
                )}
              </div>
            )}

            {/* Email Field */}
            <div>
              <div className="input-wrapper">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  {...register("email")}
                  placeholder="Email Address"
                />
              </div>
              {errors.email && (
                <p className="error-message">⚠️ {errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="input-wrapper">
                <Lock className="input-icon" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Password"
                />
                <div
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </div>
              </div>
              {errors.password && (
                <p className="error-message">⚠️ {errors.password.message}</p>
              )}
            </div>
          </div>

          <button onClick={handleSubmit(onSubmit)} disabled={loading}>
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                Processing...
              </>
            ) : (
              "Continue"
            )}
          </button>

          {/* Switch Between Login and Signup */}
          <p className="loginsignup-login">
            {state === "Sign Up" ? (
              <>
                Already have an account?{" "}
                <span onClick={() => setState("Login")}>Login here</span>
              </>
            ) : (
              <>
                Create an account?{" "}
                <span onClick={() => setState("Sign Up")}>Click here</span>
              </>
            )}
          </p>

          {/* Terms and Conditions */}
          {state === "Sign Up" && (
            <div className="loginsignup-agree">
              <input type="checkbox" required />
              <p>
                By continuing, I agree to the{" "}
                <span className="terms-links">terms of use</span> &{" "}
                <span className="terms-links">privacy policy</span>.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginSignup;
