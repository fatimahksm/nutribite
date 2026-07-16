import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RequireSuperAdminAuth from "./pages/RequireSuperAdminAuth";
import SuperAdminDashboard from "./SuperAdminDashboard";
const SuperAdminApp = () => {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route
        path="*"
        element={
          <RequireSuperAdminAuth>
            <SuperAdminDashboard />
          </RequireSuperAdminAuth>
        }
      />
    </Routes>
  );
};

export default SuperAdminApp;
