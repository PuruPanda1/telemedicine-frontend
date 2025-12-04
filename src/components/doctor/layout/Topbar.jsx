import React, { useEffect, useState } from "react";
import {
  FiBell,
  FiSearch,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import {
  IconButton,
  Avatar,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Tag,
  useColorMode,
} from "@chakra-ui/react";
import DoctorProfileModal from "../common/DoctorProfileModal";
import AccountSettingsModal from "../common/AccountSettingsModal";
import { getDoctorProfile } from "../../../services/doctorService";
import { useNavigate, useLocation } from "react-router-dom";

const pageTitleMap = {
  "/doctor/dashboard": "Overview",
  "/doctor/appointments": "Appointments",
  "/doctor/records": "Medical Records",
  "/doctor/prescriptions": "Prescriptions",
  "/doctor/settings": "Settings",
};

const Topbar = ({ pathname }) => {
  const title = pageTitleMap[pathname] || "Doctor Portal";
  const { colorMode } = useColorMode();
  const isDarkMode = colorMode === "dark";

  const ThemeToggle = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    const isDark = colorMode === "dark";

    useEffect(() => {
      if (isDark) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
    }, [isDark]);

    return (
      <IconButton
        aria-label="Toggle theme"
        size="sm"
        variant="ghost"
        onClick={toggleColorMode}
        icon={isDark ? <FiSun /> : <FiMoon />}
        color={isDark ? "yellow.300" : "gray.600"}
      />
    );
  };

  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [doctor, setDoctor] = useState({
    firstName: "Doctor",
    lastName: "",
    specialisation: "Medical",
  });

  /** -----------------------------------------------------------------
   * FETCH DOCTOR PROFILE FROM BACKEND
   * ----------------------------------------------------------------- */
  const loadDoctorProfile = async () => {
    try {
      const data = await getDoctorProfile();
      setDoctor(data);
    } catch (err) {
      console.error("Failed to load doctor profile:", err);
    }
  };

  useEffect(() => {
    loadDoctorProfile();
  }, []);

  /** -----------------------------------------------------------------
   * REFRESH TOPBAR UI WHEN PROFILE IS UPDATED
   * (emitted by updateDoctorProfile() in the modal)
   * ----------------------------------------------------------------- */
  useEffect(() => {
    const handler = (e) => {
      if (e?.detail) setDoctor(e.detail);
      else loadDoctorProfile();
    };
    window.addEventListener("doctor-profile-updated", handler);
    return () => window.removeEventListener("doctor-profile-updated", handler);
  }, []);

  /** -----------------------------------------------------------------
   * SEARCH BEHAVIOR
   * ----------------------------------------------------------------- */
  const submitSearch = () => {
    const q = query.trim();
    if (!q) return;

    let target = "/doctor/appointments";
    if (location.pathname.startsWith("/doctor/records")) target = "/doctor/records";
    if (location.pathname.startsWith("/doctor/prescriptions")) target = "/doctor/prescriptions";

    navigate(`${target}?search=${encodeURIComponent(q)}`);
  };

  const handleSignOut = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("role");
    localStorage.removeItem("doctorId");
    localStorage.removeItem("patientId");
    localStorage.removeItem("chakra-ui-color-mode");

    window.location.href = "/login";
  };


  useEffect(() => {
    if (location.pathname.startsWith("/doctor/appointments")) {
      const params = new URLSearchParams(location.search);
      const q = params.get("search") || "";
      if (q !== query) setQuery(q);
    }
  }, [location.pathname, location.search]);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b px-4 py-3">
      <div>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          E-Telemedicine • Remote Patient Monitoring
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* SEARCH BAR */}
        <div className="hidden md:flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border rounded-full px-3 py-1.5">
          <button onClick={submitSearch}>
            <FiSearch className="text-slate-400 dark:text-slate-300 text-sm" />
          </button>
          <input
            type="text"
            value={query}
            placeholder="Search..."
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submitSearch()}
            className="bg-transparent outline-none text-xs text-slate-700 dark:text-slate-200 w-48"
          />
        </div>

        <ThemeToggle />

        {/* PROFILE MENU */}
        <Menu>
          <MenuButton>
            <div className="flex items-center gap-2">
              <Avatar size="sm" name={`${doctor.firstName} ${doctor.lastName}`} />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {doctor.firstName} {doctor.lastName}
                </p>
                <Tag size="sm" colorScheme="blue">
                  {doctor.specialisation || "Doctor"}
                </Tag>
              </div>
            </div>
          </MenuButton>

          <MenuList>
            <MenuItem onClick={() => setProfileOpen(true)}>Profile</MenuItem>
            <MenuItem onClick={() => setAccountOpen(true)}>Account Settings</MenuItem>
            <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
          </MenuList>
        </Menu>

        <DoctorProfileModal
          isOpen={profileOpen}
          onClose={() => setProfileOpen(false)}
        />

        <AccountSettingsModal
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
        />
      </div>
    </header>
  );
};

export default Topbar;
