import { Navigate } from "react-router-dom";

const RequireSuperAdminAuth = ({ children }) => {
  const token = localStorage.getItem("superadminToken");
  return token ? children : <Navigate to="/superadmin/login" replace />;
};

export default RequireSuperAdminAuth;
