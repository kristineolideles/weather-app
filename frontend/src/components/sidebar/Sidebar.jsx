import { FiHome, FiCloud, FiSun, FiSettings } from "react-icons/fi";

export default function Sidebar({ sidebarOpen = true, screenSize = "desktop" }) {
  const isMobile = screenSize === "mobile";

  const menuItems = [
    { name: "Dashboard", icon: <FiHome />, color: "#1E88E5" },
    { name: "Weather", icon: <FiCloud />, color: "#00ACC1" },
    { name: "Forecast", icon: <FiSun />, color: "#FDD835" },
    { name: "Settings", icon: <FiSettings />, color: "#8E24AA" },
  ];

  return (
    <aside
      style={{
        height: "100vh",
        width: sidebarOpen ? 260 : 64,
        background: "#eeeeee",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "width 0.3s ease",
      }}
    >
      {/* COMPANY HEADER */}
      <div
        style={{
          padding: "1rem",
          whiteSpace: "nowrap",
          opacity: sidebarOpen || isMobile ? 1 : 0,
          transform: sidebarOpen || isMobile ? "translateX(0)" : "translateX(-8px)",
          transition: "all 0.2s ease",
        }}
      >
        <h4 style={{ margin: 0 }}>Company</h4>
      </div>

      {/* MENU */}
      <ul style={{ listStyle: "none", padding: "1rem", margin: 0 }}>
        {menuItems.map((item) => (
          <li
            key={item.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
              whiteSpace: "nowrap",
            }}
          >
            {/* ICON */}
            <span style={{ fontSize: "1.5rem", color: item.color }}>{item.icon}</span>

            {/* TEXT */}
            <span
              style={{
                opacity: sidebarOpen || isMobile ? 1 : 0,
                width: sidebarOpen || isMobile ? "auto" : 0,
                overflow: "hidden",
                transform: sidebarOpen || isMobile ? "translateX(0)" : "translateX(-8px)",
                transition: "all 0.2s ease",
                display: "inline-block",
              }}
            >
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
