import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/custom/Navbar";
import Sidebar from "@/components/custom/Sidebar";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <>
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />
      <Sidebar isSidebarOpen={isSidebarOpen} />
      <div
        className={`flex justify-start items-start w-full bg-neutral-50 min-h-screen lg:pt-24 lg:pr-12 font-ubuntu transition-[padding] duration-300 ease-in-out ${
          isSidebarOpen ? "lg:pl-64" : "lg:pl-0"
        }`}
      >
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
