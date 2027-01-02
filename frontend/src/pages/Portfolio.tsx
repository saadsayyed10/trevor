import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Portfolio = () => {
  const router = useNavigate();

  useEffect(() => {
    router("/sso-callback");
  }, []);

  return <div>Home</div>;
};

export default Portfolio;
