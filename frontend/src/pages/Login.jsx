import { useState } from "react";
import {
  LogIn,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Wallet,
  ChevronRight,
} from "lucide-react";
import loginBackground from "../assets/loginBackground.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  //it is handle login with backend database.
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/login",
        {
          email: formData.email,
          password: formData.password
        }
      );

      localStorage.setItem("token", response.data.token);

      setMessage(response.data.message);

      setFormData({
        email: "",
        password: "",
        rememberMe: false
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-100 via-blue-50/70 to-indigo-100/70 px-4 py-8 sm:px-8 lg:px-14 flex items-center justify-center">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">

        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25">
              <Wallet size={24} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Expense<span className="text-blue-600">Wise</span>
              </div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Track • Plan • Save
              </p>
            </div>
          </div>


          <h1 className="mt-6 max-w-lg text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight text-slate-900">
            Smart Expense Management for a{" "}
            <span className="relative inline-block text-blue-600">
              Better Tomorrow
              <span className="mt-0.5 block h-1 w-full rounded-full bg-blue-600/80" />
            </span>
          </h1>

          <p className="mt-3 max-w-md text-sm sm:text-base text-slate-600">
            Take control of your finances with ExpenseWise
          </p>

          {/* Illustration */}
          <div className="mt-6 w-full max-w-md overflow-hidden rounded-2xl">
            <img
              src={loginBackground}
              alt="Smart expense tracking illustration"
              className="h-56 sm:h-72 w-full object-contain"
            />
          </div>
        </div>

        {/* Right Login Card */}
        <div className="w-full lg:col-span-5 flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 sm:p-9 shadow-xl shadow-slate-200/80 flex flex-col gap-4"
          >
            <div className="mb-1 text-center">
              <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900">
                Welcome Back!
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Login to your ExpenseWise account
              </p>
            </div>
            {
              message && (
                <p className="text-sm text-green-500 text-center"
                >
                  {message}</p>
              )
            }
            {
              error && (
                <p>{error}</p>
              )
            }

            {/* Email Input with Leading Icon */}
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Mail size={18} />
              </span>
              <input
                id="email"
                name="email"
                type="email"
                required
                aria-label="Email Address"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            {/* Password Input with Leading Lock & Show/Hide Toggle */}
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Lock size={18} />
              </span>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                aria-label="Password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-0.5">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                <span>Remember Me</span>
              </label>

              <a
                href="/forgot-password"
                className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {/* Primary Login Button */}
            <button
              type="submit"
              className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99] cursor-pointer"
            >
              <LogIn size={18} />
              <span>Login</span>
            </button>

            {/* OR Divider */}
            <div className="my-1 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase text-slate-400">
                OR
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Register Link */}
            <p className="text-center text-xs sm:text-sm text-slate-600">
              Don't have an account?{" "}

              <Link to="/register" className="inline-flex items-center gap-0.5 font-semibold text-blue-600 hover:text-blue-700 hover:underline">
                <span>Register here</span>
                <ChevronRight size={15} />
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;