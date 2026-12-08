// import { Routes, Route } from "react-router-dom";

// import Layout from "./Layout";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/DashBord";
// import Expenses from "./pages/Expenses";
// import Transactions from "./pages/Transactions";
// import Income from "./pages/Income";
// import Budgets from "./pages/Budgets";
// import Setting from "./pages/Setting";
// import Reports from "./pages/Reports";
// import Recurring from "./pages/Recurring";
// import NotFound from "./pages/NotFound";
// import ProtectedRoutes from "./ProtectedRoutes";
import RecurringFrom from "./components/RecurringForm";
function App() {
    return (
        // <Routes>
        //     {/* Authentication pages */}
        //     <Route path="/login" element={<Login />} />
        //     <Route path="/register" element={<Register />} />

        //     {/* Application pages */}
        //     <Route element={<ProtectedRoutes/>}>
        //         <Route element={<Layout />}>
        //         <Route path="/" element={<Dashboard />} />
        //         <Route path="/expenses" element={<Expenses />} />
        //         <Route path="/income" element={<Income />} />
        //         <Route path="/budgets" element={<Budgets />} />
        //         <Route path="/transactions" element={<Transactions />} />
        //         <Route path="/recurring" element={<Recurring />} />
        //         <Route path="/reports" element={<Reports />} />
        //         <Route path="/settings" element={<Setting />} />
        //     </Route>
        //     </Route>

        //      {/* Not Found */}
        //  <Route path="*" element={<NotFound />} />
        //  </Routes> 
        <RecurringFrom/>
    );
}

export default App;