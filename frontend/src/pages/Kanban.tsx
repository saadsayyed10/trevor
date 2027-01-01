import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";

const Kanban = () => {
  const { logout } = useAuth();
  const { email, reset } = useUser();

  return (
    <div>
      <h1>{email}</h1>
      <Button
        onClick={() => {
          logout();
          reset();
        }}
      >
        Logout
      </Button>
    </div>
  );
};

export default Kanban;
