import { Navigate } from "react-router";
import { useUser } from "../context/UserContext";

function PrivateRoute({ children }) {
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;