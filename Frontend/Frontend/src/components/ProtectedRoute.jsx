import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
  
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && (!user.role || !allowedRoles.includes(user.role))) {
    return <h2>Access Denied</h2>;
  }
  
  return children;
};
  
export default ProtectedRoute;