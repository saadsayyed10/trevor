import {
  ChartCandlestickIcon,
  BoxIcon,
  KanbanIcon,
  LogOutIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";
import { useState } from "react";
import { Spinner } from "../ui/spinner";

const sidebarContents = [
  {
    icon: <ChartCandlestickIcon />,
    title: "Overview",
    path: "/workspace",
  },
  {
    icon: <BoxIcon />,
    title: "Projects",
    path: "/projects",
  },
  {
    icon: <KanbanIcon />,
    title: "Kanban",
    path: "/kanban",
  },
];

const Sidebar = ({ isSidebarOpen }: { isSidebarOpen: boolean }) => {
  const { logout } = useAuth();
  const { reset } = useUser();

  const [loading, setLoading] = useState<boolean>(false);
  const router = useNavigate();

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000);

    logout();
    reset();

    router("/sso-callback");
  };

  return (
    <aside
      className={`flex justify-start items-start flex-col lg:gap-y-2 bg-white font-ubuntu w-60 min-h-screen border absolute left-0 top-0 z-20 lg:p-6 transition-transform duration-300 ease-in-out ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {sidebarContents.map((item, idx) => (
        <Button
          variant={"ghost"}
          className="flex justify-start items-center lg:gap-x-2 w-full"
          key={idx}
          render={item.path ? <Link to={item.path} /> : undefined}
        >
          {item.icon}
          <span>{item.title}</span>
        </Button>
      ))}
      <Button
        variant={"ghost"}
        className="flex justify-start items-center lg:gap-x-2 w-full relative -bottom-96"
        onClick={handleLogout}
        disabled={loading}
      >
        {loading ? <Spinner /> : <LogOutIcon />}
        <span>Sign Out</span>
      </Button>
    </aside>
  );
};

export default Sidebar;
