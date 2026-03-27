import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const navItems = [
    { label: "Dashboard",    path: "/dashboard",   icon: "🏠" },
    { label: "Projects",     path: "/projects",    icon: "🚀" },
    { label: "Leaderboard",  path: "/leaderboard", icon: "🏆" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .sidebar-item {
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 14px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          transition: all 0.2s;
          margin-bottom: 4px;
        }
        .sidebar-item:hover {
          background: #f0fdf4;
          color: #16a34a;
        }
        .sidebar-item.active {
          background: #dcfce7;
          color: #16a34a;
          font-weight: 700;
        }
        .sidebar-item .icon {
          font-size: 20px;
          width: 28px;
          text-align: center;
        }
      `}</style>

      {/* Sidebar */}
      <div style={{
        width: "240px",
        minHeight: "100vh",
        background: "white",
        borderRight: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 50,
        boxShadow: "2px 0 12px rgba(0,0,0,0.04)",
      }}>

        {/* Logo */}
        <div
          style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"36px", cursor:"pointer", paddingLeft:"8px" }}
          onClick={() => navigate("/dashboard")}
        >
          <div style={{ width:"38px", height:"38px", background:"#16a34a", borderRadius:"11px", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <span style={{ color:"white", fontSize:"20px", fontWeight:900, fontFamily:"'Syne',sans-serif" }}>D</span>
          </div>
          <p style={{ margin:0, fontSize:"20px", fontWeight:800, color:"#16a34a", fontFamily:"'Syne',sans-serif" }}>
            Dev<span style={{ color:"#0f172a" }}>Track</span>
          </p>
        </div>

        {/* Nav Items */}
        <div style={{ flex: 1 }}>
          <p style={{ margin:"0 0 10px 8px", fontSize:"11px", fontWeight:600, color:"#94a3b8", letterSpacing:"1.5px", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif" }}>
            Menu
          </p>
          {navItems.map((item) => (
            <div
              key={item.path}
              className={`sidebar-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <span className="icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div style={{ borderTop:"1px solid #e2e8f0", paddingTop:"16px" }}>
          {/* User info */}
          <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 8px", marginBottom:"8px" }}>
            <div style={{ width:"36px", height:"36px", background:"#dcfce7", borderRadius:"10px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px", flexShrink:0 }}>
              👨‍💻
            </div>
            <div>
              <p style={{ margin:0, fontSize:"13px", fontWeight:700, color:"#0f172a", fontFamily:"'DM Sans',sans-serif" }}>
                {JSON.parse(localStorage.getItem("user") || "{}").name || "Student"}
              </p>
              <p style={{ margin:0, fontSize:"11px", color:"#94a3b8", fontFamily:"'DM Sans',sans-serif" }}>
                {JSON.parse(localStorage.getItem("user") || "{}").regNo || ""}
              </p>
            </div>
          </div>

          {/* Logout */}
          <div
            className="sidebar-item"
            onClick={handleLogout}
            style={{ color:"#ef4444" }}
          >
            <span className="icon">🚪</span>
            Logout
          </div>
        </div>

      </div>
    </>
  );
}

export default Sidebar;