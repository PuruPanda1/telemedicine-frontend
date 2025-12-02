import React from "react";
import { FiBell, FiSearch, FiSun, FiMoon } from "react-icons/fi";
import { IconButton, Avatar, Menu, MenuButton, MenuItem, MenuList, Tag, useColorMode } from "@chakra-ui/react";
import NotificationBell from "../notifications/NotificationBell";
import DoctorProfileModal from "../common/DoctorProfileModal";
import AccountSettingsModal from "../common/AccountSettingsModal";
import { getDoctor } from "../../services/doctorService";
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
  // Theme toggle component inlined so Topbar remains simple to use
  const ThemeToggle = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    const isDark = colorMode === "dark";

    React.useEffect(() => {
      // Sync Tailwind's class-based dark mode with Chakra color mode
      try {
        if (isDark) document.documentElement.classList.add("dark");
        else document.documentElement.classList.remove("dark");
      } catch {
        // ignore in non-browser environments
      }
    }, [isDark]);

    return (
      <IconButton
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        size="sm"
        variant="ghost"
        onClick={toggleColorMode}
        icon={isDark ? <FiSun /> : <FiMoon />}
        color={isDark ? "yellow.300" : "gray.600"}
      />
    );
  };

  const navigate = useNavigate();

  const [query, setQuery] = React.useState("");
  const location = useLocation();
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [accountOpen, setAccountOpen] = React.useState(false);
  const [doctor, setDoctor] = React.useState(() => {
    try {
      return getDoctor();
    } catch {
      return { firstName: "Dr.", lastName: "", specialisation: "Doctor" };
    }
  });

  const submitSearch = () => {
    const q = (query || "").trim();
    if (!q) return;
    // Determine target based on current location
    const base = location.pathname || "/doctor/appointments";
    let target = "/doctor/appointments";
    if (base.startsWith("/doctor/appointments")) target = "/doctor/appointments";
    else if (base.startsWith("/doctor/records")) target = "/doctor/records";
    else if (base.startsWith("/doctor/prescriptions")) target = "/doctor/prescriptions";
    // default: go to appointments
    navigate(`${target}?search=${encodeURIComponent(q)}`);
  };

  // Keep the Topbar input synced when viewing Appointments and the URL has a `search` query
  React.useEffect(() => {
    try {
      if (location.pathname && location.pathname.startsWith("/doctor/appointments")) {
        const params = new URLSearchParams(location.search);
        const q = params.get("search") || "";
        if (q !== query) setQuery(q);
      }
    } catch (err) {
      // ignore malformed URLs
    }
  }, [location.pathname, location.search, query]);

  // Listen for doctor profile updates (dispatched by doctorService.updateDoctor)
  React.useEffect(() => {
    const handler = (e) => {
      if (e && e.detail) setDoctor(e.detail);
      else setDoctor(getDoctor());
    };
    window.addEventListener("doctor-profile-updated", handler);
    return () => window.removeEventListener("doctor-profile-updated", handler);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-700 px-4 md:px-6 py-3">
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h1>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          E-Telemedicine • Remote Patient Monitoring
        </p>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1.5">
          <button onClick={submitSearch} aria-label="Search" className="p-0">
            <FiSearch className="text-slate-400 dark:text-slate-300 text-sm" />
          </button>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') submitSearch(); }}
            placeholder="Search appointments, patients..."
            className="bg-transparent border-none outline-none text-xs text-slate-700 dark:text-slate-200 w-48 placeholder-slate-400 dark:placeholder-slate-300 caret-slate-700 dark:caret-slate-100"
            style={{ caretColor: isDarkMode ? '#E6EEF8' : undefined }}
          />
        </div>

        <ThemeToggle />

        {/* <NotificationBell /> */}

        <>
          <Menu>
            <MenuButton>
              <div className="flex items-center gap-2">
                <Avatar size="sm" name="Dr. Rohith" />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{doctor?.firstName} {doctor?.lastName}</p>
                  <Tag size="sm" colorScheme="blue" variant="subtle" className="dark:text-slate-200">
                    {doctor?.specialisation || 'Doctor'}
                  </Tag>
                </div>
              </div>
            </MenuButton>
            <MenuList>
              <MenuItem onClick={() => setProfileOpen(true)}>Profile</MenuItem>
              <MenuItem onClick={() => setAccountOpen(true)}>Account Settings</MenuItem>
              <MenuItem>Sign out</MenuItem>
            </MenuList>
          </Menu>

          <DoctorProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
          <AccountSettingsModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
        </>
      </div>
    </header>
  );
};

export default Topbar;
