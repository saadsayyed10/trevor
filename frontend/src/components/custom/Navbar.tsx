import { Bell, SidebarClose, SidebarOpen } from "lucide-react";
import { Button } from "../ui/button";

const Navbar = ({
  isSidebarOpen,
  onToggleSidebar,
}: {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}) => {
  return (
    <header
      className={`flex justify-between items-center w-full lg:py-4 lg:px-12 bg-white font-ubuntu absolute top-0 right-0 z-20 border transition-[padding] duration-300 ease-in-out ${
        isSidebarOpen ? "lg:pl-64" : "lg:pl-0"
      }`}
    >
      <Button variant={"ghost"} onClick={onToggleSidebar}>
        <span className="relative block size-4">
          <SidebarClose
            className={`absolute inset-0 size-4 transition-all duration-300 ease-in-out ${
              isSidebarOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            }`}
          />
          <SidebarOpen
            className={`absolute inset-0 size-4 transition-all duration-300 ease-in-out ${
              isSidebarOpen
                ? "rotate-90 scale-50 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
        </span>
      </Button>
      <Button variant={"ghost"}>
        <Bell />
      </Button>
    </header>
  );
};

export default Navbar;
