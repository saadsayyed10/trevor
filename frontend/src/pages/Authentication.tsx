import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const Authentication = () => {
  const [isVerifyAccount, setIsVerifyAccount] = useState<boolean>(true);

  return (
    <div className="flex justify-center items-center w-full min-h-screen font-ubuntu bg-neutral-50">
      {isVerifyAccount ? (
        <div className="flex justify-center items-center w-110 h-60 flex-col lg:gap-y-8 border shadow-md rounded-lg lg:p-6 bg-white">
          <div className="flex justify-start items-start flex-col lg:gap-y-2 w-full">
            <Label>Email</Label>
            <Input className="w-full" placeholder="saad@grove.la" />
          </div>
          <Button className="bg-blue-700 hover:bg-blue-800 w-full" size={"lg"}>
            Verify Account
          </Button>
        </div>
      ) : (
        <div className="flex justify-center items-center w-110 h-60 flex-col lg:gap-y-8 border shadow-md rounded-lg lg:p-6 bg-white">
          <div className="flex justify-start items-start flex-col lg:gap-y-2 w-full">
            <Label>Password</Label>
            <Input className="w-full" placeholder="************************" />
          </div>
          <Button className="bg-blue-700 hover:bg-blue-800 w-full" size={"lg"}>
            Sign In
          </Button>
        </div>
      )}
    </div>
  );
};

export default Authentication;
