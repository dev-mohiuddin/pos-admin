import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function RootPage() {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth/login", {
        replace: true,
      });
    }else {
      // If authenticated, redirect to the quick signup page
      navigate("/back-office/quick-signup", {
        replace: true,
      });
    }
  }, [isAuthenticated]);

  return null;
}

export default RootPage;
