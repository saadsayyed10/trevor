import { BarChart2Icon, BoxIcon, KanbanIcon, SettingsIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const sidebarContents = [
  {
    icon: <BarChart2Icon />,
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

const Sidebar = () => {
  return (
    <aside className="flex justify-start items-start flex-col lg:gap-y-2 bg-white font-ubuntu w-60 min-h-screen border absolute left-0 top-0 z-20 lg:p-6">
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
        render={<Link to={"/settings"} />}
      >
        <SettingsIcon />
        <span>Settings</span>
      </Button>
    </aside>
  );
};

export default Sidebar;
