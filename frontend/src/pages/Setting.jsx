import { useState } from "react";
import {
  Search,
  BellPlus,
  Bell,
  ChevronDown,
  Camera,
  UserRound,
  Mail,
  Info,
  CircleAlert,
  Sun,
  Monitor,
  Lock,
  Pause,
} from "lucide-react";
import menu from "../assets/menu.png";
import settingIcon from "../assets/settings.png";
import user from "../assets/user.png";
import filter from "../assets/filter.png";
import data from "../assets/web.png";
import language from "../assets/translate.png";
import analytic from "../assets/analytic.png";
import schedule from "../assets/schedule.png";
import paint from "../assets/paint-palette.png";
import dark from "../assets/islam.png";
import database from "../assets/database.png";
import deleteIcon from "../assets/delete.png";
import secure from "../assets/secure.png";
import download from "../assets/download.png";

const THEMES = [
  { id: "light", label: "Light", icon: "sun" },
  { id: "dark", label: "Dark", icon: "dark" },
  { id: "system", label: "System", icon: "system" },
];

const ACCENT_COLORS = [
  { id: "blue", label: "Blue", swatch: "bg-blue-400 border-blue-700", ring: "ring-blue-700" },
  { id: "purple", label: "Purple", swatch: "bg-purple-400 border-purple-700", ring: "ring-purple-700" },
  { id: "green", label: "Green", swatch: "bg-green-400 border-green-700", ring: "ring-green-700" },
  { id: "orange", label: "Orange", swatch: "bg-orange-400 border-orange-700", ring: "ring-orange-700" },
  { id: "pink", label: "Pink", swatch: "bg-pink-400 border-pink-700", ring: "ring-pink-700" },
];

const Setting = () => {
  const [fullName, setFullName] = useState("Vijay");
  const [currency, setCurrency] = useState("INR (₹)");
  const [dateRange, setDateRange] = useState("This Month");
  const [selectedLang, setSelectedLang] = useState("English");
  const [showTips, setShowTips] = useState(true);
  const [emailTips, setEmailTips] = useState(true);
  const [expenseTips, setExpenseTips] = useState(true);
  const [budgetTips, setBudgetTips] = useState(true);
  const [theme, setTheme] = useState("light");
  const [accent, setAccent] = useState("blue");
  const [statusMessage, setStatusMessage] = useState("");


  const notify = (msg) => setStatusMessage(msg);

  const handleMenu = () => notify("Menu toggle triggered.");
  const handleExportData = () => notify("Exporting data as CSV...");
  const handleClearData = () => notify("Clear all data confirmation needed.");
  const handleChangePassword = () => notify("Opening change password flow...");
  const handleDeactivateAccount = () => notify("Account deactivation confirmation needed.");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e.target.value);
  }

  return (
    <div className="min-h-screen w-full bg-slate-50">
      {/* Top Navbar */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-3 shadow-xs">
        <div className="flex items-center gap-4">
          <img
            src={menu}
            alt="Menu"
            className="h-8 w-8 cursor-pointer object-contain"
            onClick={handleMenu}
          />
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
              className="w-64 rounded-2xl bg-slate-100 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none sm:w-72"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 active:scale-95"
          >
            <BellPlus size={20} />
          </button>
          <div className="flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-slate-100 active:scale-95">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 font-bold text-white">
              {fullName ? fullName.charAt(0).toUpperCase() : "V"}
            </span>
            <span className="font-medium text-slate-700">{fullName || "Vijay"}</span>
            <ChevronDown size={18} className="text-slate-500" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl p-6">
        {/* Page Title */}
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-200">
            <img
              src={settingIcon}
              alt="Settings"
              className="h-7 w-7 object-contain"
            />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Settings
            </h1>
            <p className="text-sm text-slate-500">
              Manage your account, preferences, and app settings
            </p>
          </div>
        </div>

        {statusMessage && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-medium text-purple-900">
            <span>{statusMessage}</span>
            <button
              type="button"
              onClick={() => setStatusMessage("")}
              className="text-xs font-semibold text-purple-700 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Account Information Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="flex flex-row justify-between">
              <div className="mb-5 flex items-center gap-3">
                <img src={user} alt="User" className="h-6 w-6 object-contain" />
                <div>
                  <h2 className="text-xl font-bold text-slate-700">
                    Account Information
                  </h2>
                  <p className="text-sm text-slate-400">
                    Update your personal details
                  </p>
                </div>
              </div>
              <button
                className="border focus:border-purple-700 text-slate-700 h-8 w-44 cursor-pointer rounded-lg hover:bg-purple-500 transition-transform duration-150 active:scale-95  text-base font-semibold"
              >
                Edit Profile
              </button>
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="flex shrink-0 flex-col items-center justify-center pt-2">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-300 text-3xl font-bold text-white">
                  {fullName ? fullName.charAt(0).toUpperCase() : "V"}
                </span>
                <button
                  type="button"
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-purple-600 px-3 py-2 text-sm font-semibold text-purple-800 transition hover:bg-purple-50 active:scale-95"
                >
                  <Camera size={16} className="text-purple-700" />
                  <span>Change photo</span>
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex w-full flex-1 flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="fullName"
                    className="text-sm font-medium text-slate-700"
                  >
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
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter Full Name"
                      required
                      autoComplete="name"
                      minLength={2}
                      className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-slate-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5" >
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-700"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="email"
                      type="email"
                      value="vijay@gmail.com"
                      disabled
                      className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 py-2 pl-9 pr-4 text-slate-500"
                    />
                  </div>
                </div>

                <p className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-xs font-medium text-purple-700">
                  <Info
                    size={15}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className="shrink-0 text-purple-700"
                  />
                  <span>Email cannot be changed for security reasons.</span>
                </p>
                <div
                  className="flex flex-row gap-2"
                >
                  <button
                    type="submit"
                    className="border focus:border-purple-700 text-slate-700 h-8 w-44 cursor-pointer rounded-lg hover:bg-purple-500 transition-transform duration-150 active:scale-95  text-base font-semibold"
                  >Save Changes</button>
                  <button
                    type="cancel"
                    className="border focus:border-red-700 text-slate-700 h-8 w-44 cursor-pointer rounded-lg hover:bg-red-500 transition-transform duration-150 active:scale-95  text-base font-semibold"
                  >Cancel</button>
                </div>

              </form>
            </div>
          </section>

          {/* Preferences Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="mb-5 flex items-center gap-3">
              <img
                src={filter}
                alt="Preferences"
                className="h-7 w-7 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-700">Preferences</h2>
                <p className="text-sm text-slate-400">
                  Customize your experience
                </p>
              </div>
            </div>

            <div className="flex flex-wrap flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={data} alt="" className="h-7 w-7 object-contain" />
                  <span className="font-medium text-slate-700">Currency</span>
                </div>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-48 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-purple-500 focus:outline-none"
                >
                  <option value="INR (₹)">INR (₹)</option>
                  <option value="USD ($)">USD ($)</option>
                  <option value="EUR (€)">EUR (€)</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={schedule} alt="" className="h-7 w-7 object-contain" />
                  <span className="font-medium text-slate-700">
                    Default Date Range
                  </span>
                </div>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-48 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-purple-500 focus:outline-none"
                >
                  <option value="This Month">This Month</option>
                  <option value="Last 30 Days">Last 30 Days</option>
                  <option value="This Year">This Year</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={language} alt="" className="h-7 w-7 object-contain" />
                  <span className="font-medium text-slate-700">Language</span>
                </div>
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value)}
                  className="w-48 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-purple-500 focus:outline-none"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Marathi">Marathi</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-3">
                  <img src={analytic} alt="" className="h-7 w-7 object-contain" />
                  <span className="font-medium text-slate-700">
                    Show Tips & Insights
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showTips}
                  onClick={() => setShowTips((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${showTips ? "bg-purple-600" : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${showTips ? "translate-x-5" : "translate-x-0"
                      }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Notifications Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="mb-5 flex items-center gap-3">
              <Bell size={28} strokeWidth={2.5} className="text-slate-700" />
              <div>
                <h2 className="text-xl font-bold text-slate-700">Notifications</h2>
                <p className="text-sm text-slate-400">
                  Stay updated with important alerts
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Mail size={22} className="text-slate-600" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700">
                      Email Notifications
                    </h3>
                    <p className="text-xs text-slate-400">Get updates via email</p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={emailTips}
                  onClick={() => setEmailTips((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${emailTips ? "bg-purple-600" : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${emailTips ? "translate-x-5" : "translate-x-0"
                      }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Bell size={22} className="text-slate-600" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700">
                      Expense Reminders
                    </h3>
                    <p className="text-xs text-slate-400">
                      Remind me about upcoming expenses
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={expenseTips}
                  onClick={() => setExpenseTips((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${expenseTips ? "bg-purple-600" : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${expenseTips ? "translate-x-5" : "translate-x-0"
                      }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <CircleAlert size={22} className="text-amber-500" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700">
                      Budget Alerts
                    </h3>
                    <p className="text-xs text-slate-400">
                      Notify when you are close to or exceed budget
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={budgetTips}
                  onClick={() => setBudgetTips((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${budgetTips ? "bg-purple-600" : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${budgetTips ? "translate-x-5" : "translate-x-0"
                      }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Appearance Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="flex flex-row items-center gap-3">
              <img
                src={paint}
                alt="Appearance icon"
                className="h-8 w-8 object-contain"
              />
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-slate-700">Appearance</h2>
                <p className="text-sm text-slate-400">
                  Personalize the look and feel
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-row items-center justify-between gap-4">
              <span className="text-sm font-semibold text-slate-700">Theme</span>
              <div className="flex flex-row gap-2">
                {THEMES.map((item) => {
                  const isSelected = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setTheme(item.id)}
                      className={`flex h-16 w-20 cursor-pointer flex-col items-center justify-center rounded-md border text-xs font-medium transition-all duration-150 active:scale-95 ${isSelected
                        ? "border-blue-700 bg-blue-100 text-blue-900 shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                        }`}
                    >
                      {item.icon === "sun" && <Sun size={16} className="mb-1" />}
                      {item.icon === "dark" && (
                        <img
                          src={dark}
                          alt=""
                          className="mb-1 h-4 w-4 object-contain"
                        />
                      )}
                      {item.icon === "system" && (
                        <Monitor size={16} className="mb-1" />
                      )}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-row items-center justify-between gap-4">
              <span className="text-sm font-semibold text-slate-700">
                Accent Color
              </span>
              <div className="flex flex-row items-center gap-2">
                {ACCENT_COLORS.map((color) => {
                  const isSelected = accent === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      aria-label={color.label}
                      aria-pressed={isSelected}
                      onClick={() => setAccent(color.id)}
                      className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-transform duration-100 active:scale-90 ${isSelected ? `ring-2 ${color.ring}` : "hover:scale-105"
                        }`}
                    >
                      <span
                        className={`h-6 w-6 rounded-full border ${color.swatch}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Data & Export Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="mb-5 flex items-center gap-3">
              <img
                src={database}
                alt=""
                className="h-8 w-8 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-700">
                  Data & Export
                </h2>
                <p className="text-sm text-slate-400">Manage your data</p>
              </div>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-slate-700">
                  Export Your Data
                </h3>
                <p className="max-w-xs text-sm text-slate-400">
                  Download your expenses, income, and reports as a CSV file.
                </p>
                <button
                  type="button"
                  onClick={handleExportData}
                  className="mt-1 flex w-40 cursor-pointer items-center justify-center gap-2 rounded-sm border border-purple-700 bg-purple-500 p-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-purple-600 active:scale-95"
                >
                  <img
                    src={download}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <span>Export Data</span>
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-slate-700">
                  Clear All Data
                </h3>
                <p className="max-w-xs text-sm text-slate-400">
                  This will permanently delete all your data. Please be careful.
                </p>
                <button
                  type="button"
                  onClick={handleClearData}
                  className="mt-1 flex w-40 cursor-pointer items-center justify-center gap-2 rounded-sm border border-red-700 bg-red-500 p-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-red-600 active:scale-95"
                >
                  <img
                    src={deleteIcon}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <span>Clear Data</span>
                </button>
              </div>
            </div>
          </section>

          {/* Account Actions Card */}
          <section className="rounded-xl bg-white p-6 shadow-md">
            <div className="mb-5 flex items-center gap-3">
              <img src={secure} alt="" className="h-8 w-8 object-contain" />
              <div>
                <h2 className="text-xl font-bold text-slate-700">
                  Account Actions
                </h2>
                <p className="text-sm text-slate-400">
                  Manage your account security
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Change Password
                  </h3>
                  <p className="text-xs text-slate-400">
                    Update your account password
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleChangePassword}
                  className="flex h-9 w-40 cursor-pointer items-center justify-center gap-2 rounded-sm border border-purple-500 bg-purple-600 text-sm font-semibold text-white transition-transform duration-100 hover:bg-purple-700 active:scale-95"
                >
                  <Lock size={16} />
                  <span>Change Password</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Deactivate Account
                  </h3>
                  <p className="text-xs text-slate-400">
                    Temporarily disable your account
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDeactivateAccount}
                  className="flex h-9 w-40 cursor-pointer items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white text-sm font-semibold text-slate-900 transition duration-100 hover:border-red-300 hover:bg-red-100 active:scale-95"
                >
                  <Pause size={16} />
                  <span>Deactivate</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Setting;