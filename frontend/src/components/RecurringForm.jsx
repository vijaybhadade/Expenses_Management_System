import {
    X, Wallet, House
} from "lucide-react";

import { useState } from "react";

const RecurringForm = () => {
    const [role, setRole] = useState("Select Category");
    return (
        <div className="h-150 w-100 items-center  border border-blue-700 rounded-t-xl m-4 ">
            <div className="head flex justify-between bg-blue-700 rounded-t-xl p-2 text-white font-bold items-center ">
                <span>+ Add Recurring Expense</span>
                <X className="hover:cursor-pointer" />
            </div>
            <form action="" className="bg-white m-3">
                <div className="top flex justify-around gap-2">
                    <span className="h-12 w-full gap-1 items-center text-blue-700 bg-white border border-slate-300 rounded-xl font-bold flex justify-center hover:cursor-pointer hover:bg-blue-200 p-2"> <Wallet size={18} color="blue" />Expense</span>
                    <span className="h-12 w-full  gap-1 items-center text-blue-700 bg-white border border-slate-300 rounded-xl font-bold flex justify-center hover:cursor-pointer p-2 hover:bg-green-200"> <House size={18} color="green" />Home</span>
                </div>
                <div className="flex flex-col mt-3">
                    <label htmlFor="Amount">Amount*</label>
                    <input type="text" placeholder="Enter amount" className="h-8 border border-blue-300 rounded-md" />
                </div>
                <label className="flex flex-col">
                    Category*
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="border border-blue-500 h-8 rounded-md">
                        <option value="admin">Food & Dining</option>
                        <option value="editor">Grociries</option>
                        <option value="viewer"> Transportation</option>
                        <option value="Housing & Rent">Housing & Rent</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Education">Education</option>
                        <option value="Personal Care">Personal Care</option>
                        <option value="Travel">Travel</option>
                        <option value="EMI & Loans">EMI & Loans</option>
                        <option value="Insurance">Insurance</option>
                        <option value="Family & Gift">Family & Gift</option>
                    </select>
                </label>
            </form>
        </div>
    )
}

export default RecurringForm
