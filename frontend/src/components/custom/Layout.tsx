import { Outlet } from "react-router-dom";
import Navbar from "@/components/custom/Navbar";
import Sidebar from "@/components/custom/Sidebar";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="flex justify-start items-start w-full bg-neutral-50 min-h-screen lg:pl-64 lg:pt-24 font-ubuntu">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
