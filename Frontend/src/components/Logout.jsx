import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Logout() {
  const { authUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="flex items-center gap-2">
      {authUser?.fullname && (
        <span className="hidden sm:inline whitespace-nowrap text-sm font-medium text-slate-700 dark:text-slate-200">
          Hi, {authUser.fullname.split(" ")[0]}
        </span>
      )}
      <button
        type="button"
        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-md cursor-pointer transition-colors"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Logout;
