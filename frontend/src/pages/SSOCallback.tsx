import { fetchUserAccountAPI } from "@/api_handlers/user.api";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SSOCallback = () => {
  const { token, logout } = useAuth();
  const { setId, setEmail, setCreatedAt } = useUser();

  const router = useNavigate();

  const handleGetProfile = async () => {
    try {
      await fetchUserAccountAPI(token!)
        .then((res) => {
          const user = res.data.user;
          console.log(user);

          setId(user?.id!);
          setEmail(user?.email!);
          setCreatedAt(user?.createdAt!);

          router("/workspace");
        })
        .catch((err) => {
          toast.add({
            type: "error",
            description: err?.response?.data?.error.startsWith("jwt")
              ? "You need to login to use the application."
              : err?.response?.data?.error,
          });

          logout();
          router("/login");
        });
    } catch (error: any) {
      toast.add({
        type: "error",
        description: error.message.startsWith("jwt")
          ? "You need to login to use the application."
          : error.message,
      });

      logout();
      router("/login");
    }
  };

  useEffect(() => {
    handleGetProfile();
  }, [token]);

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-neutral-50">
      <Spinner className="size-10" />
    </div>
  );
};

export default SSOCallback;
