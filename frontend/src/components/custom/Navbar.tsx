import { Bell, SidebarClose } from "lucide-react";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <header className="flex justify-between items-center w-full lg:py-4 lg:px-12 bg-white font-ubuntu absolute top-0 right-0 z-20 border lg:pl-64">
      <Button variant={"ghost"}>
        <SidebarClose />
      </Button>
      <Button variant={"ghost"}>
        <Bell />
      </Button>
    </header>
  );
};

export default Navbar;
