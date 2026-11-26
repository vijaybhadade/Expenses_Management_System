import SideBar from "./components/sideBar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex">
      <SideBar />

      <main className="min-w-0 flex-1 bg-slate-200 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;