import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import {Link,useNavigate} from "react-router-dom";

import axios from "axios";


const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const navigate=useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //it is handle submition form data and connect with backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/register",
        formData
      );

      setMessage(response.data.message);

      
      setFormData({
        name:"",
        email:"",
        password:""
      });

      setTimeout(()=>{
        navigate("/login");
      },1500);


      
    } catch (error) {
      setError(error.response?.data?.message);
    }
    
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex flex-col lg:flex-row">

      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start gap-6 px-6 py-10 lg:px-14 text-center lg:text-left">
        <span className="inline-flex items-center rounded-full bg-blue-600/15 border border-blue-500/30 px-3.5 py-1 text-sm font-semibold text-blue-400">
          ExpenseWise
        </span>

        <div className="max-w-md space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Managing expenses and expense records
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-400">
            Track your contributions with confidence and make sure every entry counts toward your goals and projects.
          </p>
        </div>

        <div className="h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl shrink-0">
          <img
            src="/src/assets/expense.jpg"
            alt="Expense tracking preview"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      
      <div className="w-full lg:w-1/2 bg-white lg:rounded-l-3xl p-6 sm:p-10 flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col gap-4"
        >
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Create a ExpenseWise Account
            </h2>
            <p className="text-sm text-slate-500">
              Create an account and manage your finances in one place.
            </p>
          </div>
           {message && (
            <p className="text-sm text-green-500 text-center"
            >{message}</p>
           )}
           {
            error && (
              <p
              className="text-sm text-red-500 text-center"
              >{error}</p>
            )
           }  
          <button
            type="button"
            className="mt-1 flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 hover:cursor-pointer"
          >
            <FontAwesomeIcon icon={faGoogle} className="h-4 w-4 text-blue-600" />
            <span>Create with Google account</span>
          </button>

          <div className="relative my-1 flex items-center">
            <div className="grow border-t border-slate-200" />
            <span className="mx-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              or
            </span>
            <div className="grow border-t border-slate-200" />
          </div>


          <div className="flex flex-col">
            <label
              htmlFor="name"
              className="mb-1.5 text-sm font-medium text-slate-700"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}

              required
              placeholder="Enter your Name"
              className="h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="mb-1.5 text-sm font-medium text-slate-700"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
              className="h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="mb-1.5 text-sm font-medium text-slate-700"
            >
              Create password
            </label>
            <input
              id="password"
              name="password"
              type="password"
               value={formData.password}
              onChange={handleChange}
              required
              placeholder="Create strong password"
              className="h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span>
              I agree with the{" "}
              <a href="#privacy" className="font-medium text-amber-600 hover:underline">
                privacy policy
              </a>{" "}
              &amp; accept the{" "}
              <a href="#terms" className="font-medium text-amber-600 hover:underline">
                terms and conditions.
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="mt-1 h-11 w-full rounded-lg bg-slate-900 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] hover:cursor-pointer"
          >
            Create account
          </button>

          <p className="text-center text-sm text-slate-600 pt-1">
            Already a user?{" "}
            <Link to="/frontend/src/pages/Login.jsx" className="font-semibold text-blue-600 hover:underline">Login </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;