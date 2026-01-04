import "./header.css";

export default function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <button className="burger" onClick={toggleSidebar}>☰</button>
      <h3>Weather Dashboard</h3>
    </header>
  );
}
