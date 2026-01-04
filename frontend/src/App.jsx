// src/App.jsx
import { useState, useEffect } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [screenSize, setScreenSize] = useState("desktop");

  useEffect(() => {
    const resize = () => {
      const w = window.innerWidth;
      if (w >= 1024) setScreenSize("desktop");
      else if (w >= 768) setScreenSize("tablet");
      else setScreenSize("mobile");
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <Sidebar
        screenSize={screenSize}
        sidebarOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* RIGHT SIDE */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#1e1e1e",
        }}
      >
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <main
          style={{
            flex: 1,
            padding: "1.5rem",
            overflowY: "auto",
          }}
        >
          <Dashboard />
        </main>

        <Footer />
      </div>
    </div>
  );
}
