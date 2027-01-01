import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const Kanban = () => {
  const { logout } = useAuth();

  return (
    <div>
      <Button onClick={() => logout()}>Logout</Button>
    </div>
  );
};

export default Kanban;
