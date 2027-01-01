import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import {
  checkAccountExistenceAPI,
  loginUserAPI,
} from "@/api_handlers/user.api";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Authentication = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const { setToken } = useAuth();

  const [isVerifyAccount, setIsVerifyAccount] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useNavigate();

  const handleCheckAccountExistence = async () => {
    setLoading(true);

    try {
      await checkAccountExistenceAPI(email)
        .then((res) => {
          const exists = res.data.existingUser;

          if (exists === true) {
            toast.add({
              type: "success",
              title: "Account existence check passed",
              description: "Please login to your account.",
            });

            setIsVerifyAccount(false);
          } else {
            toast.add({
              type: "error",
              title: "Account existence check failed",
              description: "You are not authorized to use this application.",
            });

            setEmail("");
          }
        })
        .catch((err) => {
          toast.add({
            type: "error",
            description: err?.response?.data?.error,
          });
        });
    } catch (error: any) {
      toast.add({
        type: "error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoginUser = async () => {
    setLoading(true);

    try {
      await loginUserAPI(email, password)
        .then((res) => {
          setToken(res.data.token);

          toast.add({
            type: "success",
            description: res.data.message + ".",
          });

          setEmail("");
          setPassword("");

          router("/sso-callback");
        })
        .catch((err) => {
          toast.add({
            type: "error",
            description: err?.response?.data?.error + ".",
          });

          setPassword("");
        });
    } catch (error: any) {
      toast.add({
        type: "error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen font-ubuntu bg-neutral-50">
      {isVerifyAccount ? (
        <div className="flex justify-center items-center w-110 h-60 flex-col lg:gap-y-8 border shadow-md rounded-lg lg:p-6 bg-white">
          <div className="flex justify-start items-start flex-col lg:gap-y-2 w-full">
            <Label>Email</Label>
            <Input
              className="w-full"
              placeholder="saad@grove.la"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) handleCheckAccountExistence();
              }}
            />
          </div>
          <Button
            className="bg-blue-700 hover:bg-blue-800 w-full"
            size={"lg"}
            onClick={handleCheckAccountExistence}
            disabled={loading}
          >
            {loading ? <Spinner /> : "Verify Account"}
          </Button>
        </div>
      ) : (
        <div className="flex justify-center items-center w-110 h-60 flex-col lg:gap-y-8 border shadow-md rounded-lg lg:p-6 bg-white animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-start items-start flex-col lg:gap-y-2 w-full">
            <Label>Password</Label>
            <Input
              className="w-full"
              placeholder="*****************"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) handleLoginUser();
              }}
            />
          </div>
          <Button
            className="bg-blue-700 hover:bg-blue-800 w-full"
            size={"lg"}
            onClick={handleLoginUser}
            disabled={loading}
          >
            {loading ? <Spinner /> : "Sign In"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Authentication;
