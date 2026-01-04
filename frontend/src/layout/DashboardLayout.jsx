import "../styles/layout.css";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export default function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
