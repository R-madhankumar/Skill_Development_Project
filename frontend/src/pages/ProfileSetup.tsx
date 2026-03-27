import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProfileSetup() {
  const navigate  = useNavigate();
  const [loaded, setLoaded]   = useState(false);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState("");
  const [step, setStep]       = useState(1); // Step 1 = basic info, Step 2 = platform links

  const [form, setForm] = useState({
    name:        "",
    department:  "",
    year:        "",
    section:     "",
    leetcode:    "",
    github:      "",
    linkedin:    "",
    hackerrank:  "",
    codechef:    "",
    portfolio:   "",
  });

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    // Pre-fill name/dept/year from registration if available
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setForm(f => ({
      ...f,
      name:       user.name       || "",
      department: user.department || "",
      year:       user.year       || "",
      section:    user.section    || "",
    }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStep1 = () => {
    if (!form.name || !form.department || !form.year || !form.section) {
      setError("Please fill all basic details"); return;
    }
    setError("");
    setStep(2);
  };

  const handleSubmit = () => {
    if (!form.leetcode || !form.github || !form.linkedin) {
      setError("LeetCode, GitHub and LinkedIn are mandatory"); return;
    }
    setSaving(true);
    // TODO Week 2: send to backend API
    // For now save to localStorage
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    localStorage.setItem("user", JSON.stringify({ ...user, ...form, profileComplete: true }));
    setTimeout(() => navigate("/dashboard"), 500);
  };

  return (
    <div style={{ fontFamily:"'Syne',sans-serif", minHeight:"100vh", background:"#f0fdf4", display:"flex", alignItems:"center", justifyContent:"center", padding:"32px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .form-input {
          font-family:'DM Sans',sans-serif; width:100%;
          border:1.5px solid #e2e8f0; background:#f8fafc; color:#1e293b;
          padding:13px 18px; border-radius:14px; outline:none;
          transition:all 0.2s; font-size:15px; box-sizing:border-box;
        }
        .form-input:focus { border-color:#16a34a; background:white; box-shadow:0 0 0 4px rgba(22,163,74,0.08); }
        .form-select {
          font-family:'DM Sans',sans-serif; width:100%;
          border:1.5px solid #e2e8f0; background:#f8fafc; color:#1e293b;
          padding:13px 18px; border-radius:14px; outline:none;
          transition:all 0.2s; font-size:15px; appearance:none; cursor:pointer;
        }
        .form-select:focus { border-color:#16a34a; background:white; box-shadow:0 0 0 4px rgba(22,163,74,0.08); }
        .submit-btn {
          width:100%; background:linear-gradient(135deg,#16a34a,#15803d);
          color:white; font-family:'Syne',sans-serif; font-weight:700;
          font-size:16px; padding:15px; border-radius:14px; border:none;
          cursor:pointer; transition:all 0.2s; box-shadow:0 4px 20px rgba(22,163,74,0.35);
        }
        .submit-btn:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(22,163,74,0.45); }
        .submit-btn:disabled { opacity:0.6; cursor:not-allowed; transform:none; }
        .fade-up { opacity:0; transform:translateY(20px); transition:opacity 0.5s ease,transform 0.5s ease; }
        .fade-up.show { opacity:1; transform:translateY(0); }
      `}</style>

      <div style={{ width:"100%", maxWidth:"560px" }}>

        {/* Header */}
        <div className={`fade-up ${loaded?"show":""}`} style={{ transitionDelay:"0ms", marginBottom:"32px", textAlign:"center" }}>
          <div style={{ width:"64px", height:"64px", background:"#16a34a", borderRadius:"20px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", boxShadow:"0 8px 24px rgba(22,163,74,0.3)" }}>
            <span style={{ fontSize:"30px" }}>👤</span>
          </div>
          <h1 style={{ margin:0, fontSize:"28px", fontWeight:800, color:"#0f172a" }}>
            {step === 1 ? "Basic Details" : "Platform Links"}
          </h1>
          <p style={{ margin:"8px 0 0", color:"#94a3b8", fontSize:"14px", fontFamily:"'DM Sans',sans-serif" }}>
            {step === 1 ? "Tell us about yourself" : "Connect your coding profiles"}
          </p>

          {/* Step indicator */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", marginTop:"20px" }}>
            <div style={{ width:"32px", height:"6px", borderRadius:"999px", background: step >= 1 ? "#16a34a" : "#e2e8f0" }} />
            <div style={{ width:"32px", height:"6px", borderRadius:"999px", background: step >= 2 ? "#16a34a" : "#e2e8f0" }} />
          </div>
        </div>

        {/* Card */}
        <div style={{ background:"white", borderRadius:"24px", padding:"32px", boxShadow:"0 4px 24px rgba(0,0,0,0.06)", border:"1.5px solid #e2e8f0" }}>

          {/* Error */}
          {error && (
            <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:"12px", padding:"11px 16px", marginBottom:"20px" }}>
              <p style={{ margin:0, color:"#ef4444", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>{error}</p>
            </div>
          )}

          {/* ── STEP 1 — Basic Info ── */}
          {step === 1 && (
            <div>
              {/* Name */}
              <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                Full Name <span style={{ color:"#ef4444" }}>*</span>
              </label>
              <input name="name" className="form-input" type="text" placeholder="e.g. Madhan Kumar" value={form.name} onChange={handleChange} style={{ marginBottom:"16px" }} />

              {/* Department + Year + Section */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px", marginBottom:"16px" }}>
                <div>
                  <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                    Department <span style={{ color:"#ef4444" }}>*</span>
                  </label>
                  <select name="department" className="form-select" value={form.department} onChange={handleChange}>
                    <option value="">Select</option>
                    {["CSE","IT","ECE","EEE","MECH","CIVIL"].map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                    Year <span style={{ color:"#ef4444" }}>*</span>
                  </label>
                  <select name="year" className="form-select" value={form.year} onChange={handleChange}>
                    <option value="">Select</option>
                    {["1st Year","2nd Year","3rd Year","4th Year"].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                    Section <span style={{ color:"#ef4444" }}>*</span>
                  </label>
                  <select name="section" className="form-select" value={form.section} onChange={handleChange}>
                    <option value="">Select</option>
                    {["A","B","C","D"].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <button className="submit-btn" onClick={handleStep1}>
                Next → Platform Links
              </button>
            </div>
          )}

          {/* ── STEP 2 — Platform Links ── */}
          {step === 2 && (
            <div>
              {/* Mandatory */}
              <p style={{ margin:"0 0 16px", fontSize:"13px", fontWeight:600, color:"#16a34a", fontFamily:"'DM Sans',sans-serif", textTransform:"uppercase", letterSpacing:"1px" }}>
                Mandatory
              </p>

              {[
                { name:"leetcode",  label:"LeetCode Username",  placeholder:"e.g. madhan_kumar",           icon:"💻", mandatory:true },
                { name:"github",    label:"GitHub Username",     placeholder:"e.g. R-madhankumar",          icon:"🐙", mandatory:true },
                { name:"linkedin",  label:"LinkedIn Profile URL",placeholder:"e.g. linkedin.com/in/madhan", icon:"💼", mandatory:true },
              ].map((field) => (
                <div key={field.name} style={{ marginBottom:"14px" }}>
                  <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                    {field.icon} {field.label} <span style={{ color:"#ef4444" }}>*</span>
                  </label>
                  <input name={field.name} className="form-input" type="text" placeholder={field.placeholder} value={(form as any)[field.name]} onChange={handleChange} />
                </div>
              ))}

              {/* Optional */}
              <p style={{ margin:"20px 0 16px", fontSize:"13px", fontWeight:600, color:"#94a3b8", fontFamily:"'DM Sans',sans-serif", textTransform:"uppercase", letterSpacing:"1px" }}>
                Optional
              </p>

              {[
                { name:"hackerrank", label:"HackerRank Username", placeholder:"e.g. madhan_hr",   icon:"⚡" },
                { name:"codechef",   label:"CodeChef Username",   placeholder:"e.g. madhan_cc",   icon:"👨‍🍳" },
                { name:"portfolio",  label:"Portfolio Website",   placeholder:"e.g. madhan.dev",  icon:"🌐" },
              ].map((field) => (
                <div key={field.name} style={{ marginBottom:"14px" }}>
                  <label style={{ display:"block", fontSize:"13px", fontWeight:600, color:"#475569", marginBottom:"7px", fontFamily:"'DM Sans',sans-serif" }}>
                    {field.icon} {field.label}
                  </label>
                  <input name={field.name} className="form-input" type="text" placeholder={field.placeholder} value={(form as any)[field.name]} onChange={handleChange} />
                </div>
              ))}

              {/* Buttons */}
              <div style={{ display:"flex", gap:"12px", marginTop:"24px" }}>
                <button
                  onClick={() => { setStep(1); setError(""); }}
                  style={{ flex:1, background:"#f1f5f9", color:"#475569", border:"none", padding:"14px", borderRadius:"14px", fontSize:"15px", fontWeight:600, cursor:"pointer", fontFamily:"'Syne',sans-serif" }}
                >
                  ← Back
                </button>
                <button className="submit-btn" style={{ flex:2 }} onClick={handleSubmit} disabled={saving}>
                  {saving ? "Saving..." : "Complete Profile →"}
                </button>
              </div>
            </div>
          )}

        </div>

        <p style={{ textAlign:"center", color:"#94a3b8", fontSize:"13px", fontFamily:"'DM Sans',sans-serif", marginTop:"16px" }}>
          You can update these details anytime from your profile
        </p>
      </div>
    </div>
  );
}

export default ProfileSetup;