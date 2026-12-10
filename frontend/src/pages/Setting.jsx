
import {
  Search, BellPlus, ChevronDown, Camera, UserRound, Mail, Info
} from "lucide-react";
import menu from "../assets/menu.png";
import settingIcon from "../assets/settings.png";
import user from "../assets/user.png";
import filter from "../assets/filter.png";
import data from "../assets/web.png";
import language from "../assets/translate.png";
import analytic from "../assets/analytic.png";
import schudule from "../assets/schedule.png";
const Setting = () => {
  const handleMenu = () => {
    alert("this is menu bar!");
  }

  const preferData = [
    { img: data, title: "Currency", des: "INR(₹)" },
    { img: data, title: "Currency", des: "INR(₹)" },
    { img: data, title: "Currency", des: "INR(₹)" },
    { img: data, title: "Currency", des: "INR(₹)" },
  ];
  return (
    <div className="  w-full ">
      <div className="flex flex-row justify-between items-center bg-white">
        <div className="flex flex-row items-center gap-4 m-4">
          <img src={menu} alt="menu_png" className="h-8 w-8 object-contain  hover:cursor-pointer" onClick={handleMenu} />
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              placeholder="Search Transaction..."
              aria-label="Search Transaction"
              className="rounded-2xl border border-none bg-slate-300 py-2 pl-9 pr-3 text-slate-700 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-row items-center gap-3">
          <BellPlus size={18} className=" transition-transform duration-150 active:scale-95 hover:cursor-pointer " />
          <div className=" flex flex-row gap-3 p-1.2 rounded-xl items-center hover:cursor-pointer transition-transform duration-150 active:scale-95 ">
            <span className="h-8 w-8 rounded-full bg-purple-500 text-white flex justify-center items-center font-bold ">V</span>
            <span>Vijay</span>
            <ChevronDown size={18} />
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-2  items-center m-4">
        <span className="rounded-xl bg-purple-300 h-12 w-12 flex justify-center items-center"><img src={settingIcon} alt="setting_png" className="h-8 w-8 object-contain " /></span>
        <div className="flex flex-col">
          <h1 className="text-3xl text-slate-800 font-bold">Settings</h1>
          <span className="text-slate-400">Manage your account,preferences and app settings</span>
        </div>
      </div>
      <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 ">
        <div className="h-80 w-150 rounded-xl border border-none bg-white p-4 shadow-md m-4">
          <div className="flex flex-row items-center gap-2">
            <img src={user} alt="user_png" className="h-6 w-6 object-contain" />
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-slate-700">Account Information</h1>
              <span className="text-slate-400">Update your personal details</span>
            </div>
          </div>

          <div className="mt-2 flex flex-row items-center gap-4">
            <div className="flex h-56 w-48 shrink-0 flex-col items-center justify-center">
              <span className="flex h-18 w-18 items-center justify-center rounded-full bg-purple-300 text-3xl font-bold text-white">
                V
              </span>
              <button
                type="button"
                className="mt-4 flex flex-row items-center justify-center gap-2 rounded-md border border-purple-600 p-2 shadow-purple-300 transition-transform duration-150 hover:cursor-pointer active:scale-95"
              >
                <Camera size={18} color="purple" />
                <span className="font-bold text-purple-800">Change photo</span>
              </button>
            </div>

            <form className="flex flex-1 flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <UserRound
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter Full Name"
                    className="w-full rounded-md border border-slate-400 py-2 pl-9 pr-3 text-slate-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="email"
                    type="email"
                    placeholder="vijay@gmail.com"
                    className="w-full rounded-md border border-slate-400 py-2 pl-9 pr-4 text-slate-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <p className="mt-1 flex flex-row items-center gap-1.5 rounded-md bg-purple-100 px-2.5 py-1.5 text-xs font-medium text-purple-700">
                <Info size={14} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-purple-700" />
                <span>Email cannot be changed for security reasons.</span>
              </p>
            </form>
          </div>
        </div>
        <div className="h-80 w-150 rounded-xl border border-none bg-white p-4 shadow-md m-4">
          <div className="flex flex-row items-center gap-3">
            <img src={filter} alt="user_png" className="h-8 w-8 object-contain" />
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-slate-700">Preferances</h1>
              <span className="text-slate-400">Customize  your exprencies</span>
            </div>
          </div>
          <div className="flex flex-row justify-between mb-2">
            <div className="flex flex-row gap-3 items-center ">
              <img src={data} alt="data_png" className="h-8 w-8 object-contain" />
              <span>Currency</span>
            </div>
            <div className="border border-slate-600 p-2 w-70 flex flex-row rounded-md hover:cursor-pointer active:scale-95 transition-transform duration-150 gap-2 items-center justify-between">
              <span >INR(₹)</span>
              <ChevronDown size={18} />
            </div>
          </div>
          <div className="flex flex-row justify-between mb-2">
            <div className="flex flex-row gap-3 items-center ">
              <img src={schudule} alt="schudule_png" className="h-8 w-8 object-contain" />
              <span>Default Date Range</span>
            </div>
            <div className="border border-slate-600 p-2 w-70 flex flex-row rounded-md hover:cursor-pointer active:scale-95 transition-transform duration-150 gap-2 items-center justify-between">
              <span >This Month</span>
              <ChevronDown size={18} />
            </div>
          </div>
          <div className="flex flex-row justify-between mb-2">
            <div className="flex flex-row gap-3 items-center ">
              <img src={language} alt="language_png" className="h-8 w-8 object-contain" />
              <span>Language</span>
            </div>
            <div className="border border-slate-600 p-2 w-70 flex flex-row rounded-md hover:cursor-pointer active:scale-95 transition-transform duration-150 gap-2 items-center justify-between">
              <span >English</span>
              <ChevronDown size={18} />
            </div>
          </div>
          <div className="flex flex-row justify-between mb-2">
            <div className="flex flex-row gap-3 items-center ">
              <img src={analytic} alt="analytic_png" className="h-8 w-8 object-contain" />
              <span>Show Tips & Insights</span>
            </div>
            <div className="border border-slate-600 p-2 w-70 flex flex-row rounded-md hover:cursor-pointer active:scale-95 transition-transform duration-150 gap-2 items-center justify-between">
              <span >INR(₹)</span>
              <ChevronDown size={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Setting;
