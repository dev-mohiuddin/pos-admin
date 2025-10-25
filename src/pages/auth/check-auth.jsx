import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export const IsLogin = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    // Not logged in
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }
  return children || <Outlet />;
};

export const RoleGuard = (role) => {
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    // Not logged in
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user?.role)) {
    // Logged in, but not authorized
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};
