import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function StatCard({ title, value, color, icon }: { title: string; value: string | number; color: string; icon: string }) {
  return (
    <div style={{ background:"white", borderRadius:"20px", padding:"20px 24px", border:"1.5px solid #e2e8f0", boxShadow:"0 2px 12px rgba(0,0,0,0.04)", transition:"all 0.2s" }}
      onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"10px" }}>
        <p style={{ margin:0, fontSize:"13px", fontWeight:600, color:"#64748b", fontFamily:"'DM Sans',sans-serif" }}>{title}</p>
        <span style={{ fontSize:"22px" }}>{icon}</span>
      </div>
      <p style={{ margin:0, fontSize:"32px", fontWeight:800, color, fontFamily:"'Syne',sans-serif" }}>{value}</p>
    </div>
  );
}

function Dashboard() {
  const navigate  = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profileComplete, setProfileComplete] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(stored);
    // Check if profile is complete
    if (stored.leetcode && stored.github && stored.linkedin) {
      setProfileComplete(true);
    }
  }, []);

  const totalSolved = 49; // dummy — Week 2 from API

  // ── EMPTY STATE — profile not complete ──
  if (!profileComplete) {
    return (
      <div style={{ fontFamily:"'Syne',sans-serif", background:"#f0fdf4", minHeight:"100vh", display:"flex" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');`}</style>
        <Navbar />
        <div style={{ marginLeft:"240px", flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"32px" }}>
          <div style={{ textAlign:"center", maxWidth:"480px" }}>

            {/* Empty illustration */}
            <div style={{ width:"120px", height:"120px", background:"white", borderRadius:"32px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", boxShadow:"0 8px 32px rgba(0,0,0,0.08)", border:"1.5px solid #e2e8f0" }}>
              <span style={{ fontSize:"56px" }}>👤</span>
            </div>

            <h1 style={{ margin:"0 0 12px", fontSize:"26px", fontWeight:800, color:"#0f172a" }}>
              Complete Your Profile
            </h1>
            <p style={{ margin:"0 0 32px", color:"#64748b", fontSize:"15px", fontFamily:"'DM Sans',sans-serif", lineHeight:1.6 }}>
              Add your LeetCode, GitHub and LinkedIn profiles to unlock your dashboard and appear on the leaderboard!
            </p>

            {/* What you unlock */}
            <div style={{ background:"white", borderRadius:"20px", padding:"20px 24px", border:"1.5px solid #e2e8f0", marginBottom:"28px", textAlign:"left" }}>
              <p style={{ margin:"0 0 14px", fontSize:"13px", fontWeight:700, color:"#475569", fontFamily:"'DM Sans',sans-serif", textTransform:"uppercase", letterSpacing:"1px" }}>
                After completing profile you get:
              </p>
              {[
                ["📊","Personal stats dashboard"],
                ["🏆","Leaderboard ranking with XP"],
                ["💻","LeetCode progress tracking"],
                ["🐙","GitHub activity tracking"],
                ["👥","View other students profiles"],
              ].map(([icon, text]) => (
                <div key={text} style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"10px" }}>
                  <span style={{ fontSize:"18px" }}>{icon}</span>
                  <p style={{ margin:0, fontSize:"14px", color:"#475569", fontFamily:"'DM Sans',sans-serif" }}>{text}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/profile-setup")}
              style={{ width:"100%", background:"linear-gradient(135deg,#16a34a,#15803d)", color:"white", border:"none", padding:"16px", borderRadius:"16px", fontSize:"16px", fontWeight:700, cursor:"pointer", fontFamily:"'Syne',sans-serif", boxShadow:"0 4px 20px rgba(22,163,74,0.35)" }}
            >
              + Complete My Profile →
            </button>

          </div>
        </div>
      </div>
    );
  }

  // ── FULL DASHBOARD — profile complete ──
  return (
    <div style={{ fontFamily:"'Syne',sans-serif", background:"#f0fdf4", minHeight:"100vh", display:"flex" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');`}</style>

      <Navbar />

      <div style={{ marginLeft:"240px", flex:1, padding:"32px" }}>

        {/* Profile Card */}
        <div style={{ background:"linear-gradient(135deg,#15803d,#16a34a,#22c55e)", borderRadius:"24px", padding:"28px 32px", marginBottom:"24px", position:"relative", overflow:"hidden", boxShadow:"0 8px 32px rgba(22,163,74,0.25)" }}>
          <div style={{ position:"absolute", top:"-60px", right:"-60px", width:"220px", height:"220px", background:"rgba(255,255,255,0.08)", borderRadius:"50%" }} />
          <div style={{ position:"relative", zIndex:2, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"16px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"18px" }}>
              <div style={{ width:"64px", height:"64px", background:"rgba(255,255,255,0.2)", borderRadius:"18px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"32px", border:"2px solid rgba(255,255,255,0.3)" }}>
                👨‍💻
              </div>
              <div>
                <p style={{ margin:0, color:"white", fontSize:"22px", fontWeight:800 }}>{user?.name || "Student"}</p>
                <p style={{ margin:0, color:"rgba(255,255,255,0.75)", fontSize:"13px", fontFamily:"'DM Sans',sans-serif", marginTop:"4px" }}>
                  {user?.regNo} · {user?.department} · {user?.year} · Section {user?.section}
                </p>
                {/* Platform links */}
                <div style={{ display:"flex", gap:"10px", marginTop:"8px", flexWrap:"wrap" }}>
                  {user?.leetcode  && <span style={{ background:"rgba(255,255,255,0.15)", color:"white", fontSize:"12px", padding:"3px 10px", borderRadius:"999px", fontFamily:"'DM Sans',sans-serif" }}>💻 {user.leetcode}</span>}
                  {user?.github    && <span style={{ background:"rgba(255,255,255,0.15)", color:"white", fontSize:"12px", padding:"3px 10px", borderRadius:"999px", fontFamily:"'DM Sans',sans-serif" }}>🐙 {user.github}</span>}
                  {user?.linkedin  && <span style={{ background:"rgba(255,255,255,0.15)", color:"white", fontSize:"12px", padding:"3px 10px", borderRadius:"999px", fontFamily:"'DM Sans',sans-serif" }}>💼 LinkedIn</span>}
                </div>
              </div>
            </div>
            <div style={{ textAlign:"right" }}>
              <p style={{ margin:0, color:"#bbf7d0", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>Current Rank</p>
              <p style={{ margin:0, color:"white", fontSize:"20px", fontWeight:800 }}>Silver Coder</p>
              <p style={{ margin:0, color:"#bbf7d0", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>1240 XP earned</p>
              <button
                onClick={() => navigate("/profile-setup")}
                style={{ marginTop:"10px", background:"rgba(255,255,255,0.2)", color:"white", border:"1px solid rgba(255,255,255,0.3)", padding:"7px 16px", borderRadius:"10px", fontSize:"12px", fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}
              >
                ✏️ Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"16px", marginBottom:"24px" }}>
          <StatCard title="LeetCode Solved"    value={totalSolved} color="#f59e0b" icon="💻" />
          <StatCard title="GitHub Active Days"  value={45}          color="#16a34a" icon="🐙" />
          <StatCard title="Repositories"        value={8}           color="#3b82f6" icon="📁" />
          <StatCard title="Total XP"            value={1240}        color="#8b5cf6" icon="⚡" />
        </div>

        {/* Bottom row */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>

          {/* LeetCode Breakdown */}
          <div style={{ background:"white", borderRadius:"20px", padding:"24px", border:"1.5px solid #e2e8f0", boxShadow:"0 2px 12px rgba(0,0,0,0.04)" }}>
            <p style={{ margin:"0 0 20px", fontSize:"16px", fontWeight:700, color:"#0f172a" }}>💻 LeetCode Breakdown</p>
            {[
              { label:"Easy",   value:30, color:"#22c55e", bg:"#dcfce7", total:100 },
              { label:"Medium", value:15, color:"#f59e0b", bg:"#fef9c3", total:100 },
              { label:"Hard",   value:4,  color:"#ef4444", bg:"#fee2e2", total:50  },
            ].map((item) => (
              <div key={item.label} style={{ marginBottom:"16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:600, color:"#475569" }}>{item.label}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:700, color:item.color }}>{item.value}</span>
                </div>
                <div style={{ background:item.bg, borderRadius:"999px", height:"8px", overflow:"hidden" }}>
                  <div style={{ width:`${(item.value/item.total)*100}%`, background:item.color, height:"100%", borderRadius:"999px" }} />
                </div>
              </div>
            ))}
          </div>

          {/* Platform Links */}
          <div style={{ background:"white", borderRadius:"20px", padding:"24px", border:"1.5px solid #e2e8f0", boxShadow:"0 2px 12px rgba(0,0,0,0.04)" }}>
            <p style={{ margin:"0 0 20px", fontSize:"16px", fontWeight:700, color:"#0f172a" }}>🔗 My Profiles</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
              {[
                { label:"LeetCode",   value:user?.leetcode,   icon:"💻", color:"#f59e0b", bg:"#fef9c3", url:`https://leetcode.com/${user?.leetcode}` },
                { label:"GitHub",     value:user?.github,     icon:"🐙", color:"#16a34a", bg:"#dcfce7", url:`https://github.com/${user?.github}` },
                { label:"LinkedIn",   value:"View Profile",   icon:"💼", color:"#0077b5", bg:"#dbeafe", url:user?.linkedin },
                { label:"HackerRank", value:user?.hackerrank, icon:"⚡", color:"#22c55e", bg:"#dcfce7", url:`https://hackerrank.com/${user?.hackerrank}` },
                { label:"CodeChef",   value:user?.codechef,   icon:"👨‍🍳", color:"#8b5cf6", bg:"#ede9fe", url:`https://codechef.com/users/${user?.codechef}` },
                { label:"Portfolio",  value:user?.portfolio,  icon:"🌐", color:"#3b82f6", bg:"#dbeafe", url:user?.portfolio },
              ].filter(p => p.value).map((platform) => (
                <a key={platform.label} href={platform.url} target="_blank" rel="noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px 16px", background:platform.bg, borderRadius:"14px", textDecoration:"none", transition:"all 0.2s" }}>
                  <span style={{ fontSize:"20px" }}>{platform.icon}</span>
                  <div>
                    <p style={{ margin:0, fontSize:"12px", color:"#64748b", fontFamily:"'DM Sans',sans-serif" }}>{platform.label}</p>
                    <p style={{ margin:0, fontSize:"14px", fontWeight:600, color:platform.color, fontFamily:"'DM Sans',sans-serif" }}>{platform.value}</p>
                  </div>
                  <span style={{ marginLeft:"auto", color:platform.color, fontSize:"14px" }}>→</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;