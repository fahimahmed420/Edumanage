import { useState, useRef, useContext, useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaUsers,
  FaChalkboardTeacher,
  FaClipboardList,
  FaPlus,
  FaBookOpen,
  FaSignOutAlt,
  FaAngleLeft,
  FaAngleRight,
  FaHome,
  FaFileInvoice,
  FaTachometerAlt, // new dashboard icon
} from "react-icons/fa";
import Lottie from "lottie-react";
import Swal from "sweetalert2";
import GraduationHat from "../assets/logo-animation.json";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router";

const DashboardLayout = () => {
  const { user, userFromDB, signOutUser } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(
    document.documentElement.getAttribute("data-theme") === "dark"
  );
  const dropdownRef = useRef();
  const navigate = useNavigate();

  const role = userFromDB?.role || "student";
  const profilePhoto = userFromDB?.photo || "https://i.ibb.co/9t9cYgW/avatar.png";

  const handleLogout = () => {
    signOutUser()
      .then(() => {
        setDropdownOpen(false);
        Swal.fire("Logged out!", "", "success");
        navigate("/");
      })
      .catch(console.error);
  };

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.removeAttribute("data-theme"); // light
    } else {
      document.documentElement.setAttribute("data-theme", "dark"); // dark
    }
    setIsDark(!isDark);
  };

  const themeButton = (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={isDark}
        onChange={toggleTheme}
      />
      <div
        className="w-20 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-300 
               peer-checked:from-gray-400 peer-checked:to-gray-700
               transition-all duration-500 relative after:content-['☀️'] 
               after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full 
               after:h-8 after:w-8 after:flex after:items-center after:justify-center 
               after:transition-all after:duration-500 peer-checked:after:translate-x-10 
               peer-checked:after:content-['🌙'] after:shadow-md after:text-lg"
      ></div>
    </label>
  );

  const dashboardLinks = {
    admin: [
      { to: "/", label: "Home", icon: <FaHome /> },
      { to: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
      { to: "/dashboard/profile", label: "Profile", icon: <FaUser /> },
      { to: "/dashboard/all-users", label: "Users", icon: <FaUsers /> },
      { to: "/dashboard/all-classes", label: "Manage Classes", icon: <FaChalkboardTeacher /> },
      { to: "/dashboard/teacher-requests", label: "Teachers", icon: <FaClipboardList /> },
    ],
    teacher: [
      { to: "/", label: "Home", icon: <FaHome /> },
      { to: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
      { to: "/dashboard/profile", label: "Profile", icon: <FaUser /> },
      { to: "/dashboard/add-class", label: "Add Class", icon: <FaPlus /> },
      { to: "/dashboard/my-classes", label: "My Classes", icon: <FaBookOpen /> },
    ],
    student: [
      { to: "/", label: "Home", icon: <FaHome /> },
      { to: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
      { to: "/dashboard/profile", label: "Profile", icon: <FaUser /> },
      { to: "/dashboard/my-enroll-classes", label: "My Enrolled Classes", icon: <FaBookOpen /> },
      { to: "/dashboard/my-order", label: "My Orders", icon: <FaFileInvoice /> },
    ],
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={`flex flex-col bg-black text-gray-200 shadow-sm p-4 transition-all duration-300
          ${sidebarCollapsed ? "w-20" : "w-64"} h-screen sticky top-0`}
      >
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="self-end mb-4 p-1 rounded-md hover:bg-gray-700 text-gray-300"
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {sidebarCollapsed ? <FaAngleRight /> : <FaAngleLeft />}
        </button>

        <nav className="flex flex-col gap-1 flex-grow">
          {dashboardLinks[role].map((item, idx) => (
            <NavLink
              key={idx}
              to={item.to}
              end={item.to === "/dashboard"} // exact match only for dashboard
              className={({ isActive }) =>
                `flex items-center gap-3 py-2 px-3 rounded-md hover:bg-blue-600 transition ${isActive ? "bg-blue-700 font-semibold" : ""
                }`
              }
              title={sidebarCollapsed ? item.label : undefined} // tooltip
            >
              <div className="text-lg flex-shrink-0">{item.icon}</div>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="mt-auto flex items-center gap-3 py-2 px-3 rounded-md text-red-600 hover:bg-red-600 hover:text-white"
            title={sidebarCollapsed ? "Logout" : undefined} // tooltip
          >
            <FaSignOutAlt className="text-lg flex-shrink-0" />
            {!sidebarCollapsed && "Logout"}
          </button>
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <nav className="bg-theme text-theme sticky top-0 z-50 shadow-lg">
          <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-2">
              <Lottie className="w-10 md:w-12" animationData={GraduationHat} loop />
            </div>
            <div className="flex items-center gap-4">
              {themeButton}
              {user && (
                <div className="relative" ref={dropdownRef}>
                  <img
                    src={profilePhoto}
                    alt="Profile"
                    className="w-9 h-9 md:w-10 md:h-10 rounded-full border cursor-pointer object-cover"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  />
                  {/* Dropdown remains unchanged */}
                  <div
                    className={`absolute right-0 mt-4 w-48 bg-theme backdrop-blur-md border border-gray-200 
                      rounded-xl shadow-2xl z-30 transition-all duration-300 origin-top-right transform
                      ${dropdownOpen
                        ? "scale-100 opacity-100 translate-y-0"
                        : "scale-95 opacity-0 pointer-events-none -translate-y-2"}`}
                  >
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="font-semibold text-gray-800 truncate">
                        {userFromDB?.name || user.displayName || "User"}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {user?.email || "No Email"}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <NavLink
                        to="/dashboard/profile"
                        className="px-4 py-2 text-theme text-theme-hover hover:bg-blue-50 transition"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Profile
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-left text-red-600 hover:bg-red-50 hover:text-red-700 transition rounded-b-xl"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-1 p-4 overflow-y-auto section-0">
          <Outlet />
        </main>
      </div>

      <ToastContainer position="bottom-right" theme="colored" />
    </div>
  );
};

export default DashboardLayout;
