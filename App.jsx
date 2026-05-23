import { useState, useRef } from "react";

const TRAINERS = [
  {
    id: 1,
    name: "Mardavean Brooks",
    title: "CPT · PTA Student",
    gym: "Fit for Life 24",
    gymAffiliated: true,
    location: "Greenville, NC",
    specialty: ["Strength & Conditioning", "Injury Prevention", "Mobility"],
    showPricing: true,
    rateRange: { min: 55, max: 75 },
    packages: [
      { name: "Single Session", sessions: 1, price: 75, note: "Great for a first try" },
      { name: "Starter Pack", sessions: 5, price: 325, note: "Save $50" },
      { name: "Commit Pack", sessions: 10, price: 599, note: "Most popular — save $151" },
    ],
    rating: 4.9,
    reviews: 38,
    available: true,
    bio: "I combine personal training with physical therapist assistant knowledge to build programs that are both effective and joint-smart. Whether you're recovering or just starting out, I'll meet you where you are.",
    sessions: ["In-Gym", "Online"],
    avatar: "MB",
    color: "#2D6A4F",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80", caption: "Client transformation — 12 weeks" },
      { type: "image", url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80", caption: "Deadlift coaching at Fit for Life" },
      { type: "image", url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80", caption: "Mobility work session" },
    ],
  },
  {
    id: 2,
    name: "Jalissa Monroe",
    title: "NASM-CPT · Nutrition Coach",
    gym: null,
    gymAffiliated: false,
    location: "Greenville, NC",
    specialty: ["Weight Loss", "HIIT", "Nutrition Planning"],
    showPricing: true,
    rateRange: { min: 70, max: 90 },
    packages: [
      { name: "Single Session", sessions: 1, price: 90, note: "" },
      { name: "5-Session Pack", sessions: 5, price: 399, note: "Save $51" },
      { name: "10-Session Pack", sessions: 10, price: 750, note: "Best value" },
    ],
    rating: 4.8,
    reviews: 61,
    available: true,
    bio: "Former D1 athlete turned full-time coach. I specialize in sustainable fat loss with a no-crash, no-diet approach — real food, real movement, real results.",
    sessions: ["Online", "In-Home"],
    avatar: "JM",
    color: "#B5451B",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80", caption: "HIIT circuit training" },
      { type: "image", url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80", caption: "Meal prep coaching" },
    ],
  },
  {
    id: 3,
    name: "Derek Owusu",
    title: "CSCS · Olympic Lifting Coach",
    gym: "Peak Performance Gym",
    gymAffiliated: true,
    location: "Greenville, NC",
    specialty: ["Olympic Lifting", "Power", "Athletic Performance"],
    showPricing: false,
    rateRange: { min: 85, max: 110 },
    packages: [
      { name: "Single Session", sessions: 1, price: 110, note: "" },
      { name: "Athlete Pack", sessions: 8, price: 799, note: "Save $81" },
    ],
    rating: 5.0,
    reviews: 24,
    available: false,
    bio: "Certified Strength and Conditioning Specialist with 8 years coaching competitive lifters. I build explosive athletes and confident beginners with the same rigor.",
    sessions: ["In-Gym"],
    avatar: "DO",
    color: "#1A3A5C",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80", caption: "Clean & jerk coaching" },
    ],
  },
  {
    id: 4,
    name: "Camille Tran",
    title: "CPT · Pre/Postnatal Specialist",
    gym: null,
    gymAffiliated: false,
    location: "Greenville, NC",
    specialty: ["Pre/Postnatal", "Core Rehab", "Low-Impact"],
    showPricing: true,
    rateRange: { min: 65, max: 80 },
    packages: [
      { name: "Intro Session", sessions: 1, price: 80, note: "Includes assessment" },
      { name: "Trimester Pack", sessions: 6, price: 420, note: "Save $60" },
      { name: "Full Program", sessions: 12, price: 780, note: "12 weeks of support" },
    ],
    rating: 4.9,
    reviews: 47,
    available: true,
    bio: "Helping moms feel strong before, during, and after pregnancy. My programming is science-backed, pelvic-floor aware, and completely judgment-free.",
    sessions: ["Online", "In-Home", "In-Gym"],
    avatar: "CT",
    color: "#7B3F8A",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80", caption: "Prenatal yoga session" },
      { type: "image", url: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=400&q=80", caption: "Postnatal core rehab" },
    ],
  },
  {
    id: 5,
    name: "Terrell Simms",
    title: "ACE-CPT · Group Fitness Instructor",
    gym: "Elevate ECU-Area Gym",
    gymAffiliated: true,
    location: "Greenville, NC",
    specialty: ["Cardio", "Group Training", "Functional Fitness"],
    showPricing: true,
    rateRange: { min: 45, max: 65 },
    packages: [
      { name: "Drop-In", sessions: 1, price: 65, note: "" },
      { name: "Monthly Unlimited", sessions: 20, price: 249, note: "Best for regulars" },
    ],
    rating: 4.7,
    reviews: 92,
    available: true,
    bio: "High energy, high accountability. I run private sessions and small group classes that keep you coming back because it's actually fun.",
    sessions: ["In-Gym"],
    avatar: "TS",
    color: "#C0392B",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=80", caption: "Group HIIT class" },
    ],
  },
  {
    id: 6,
    name: "Priya Nair",
    title: "ACSM-CPT · Yoga & Mobility",
    gym: null,
    gymAffiliated: false,
    location: "Greenville, NC",
    specialty: ["Mobility", "Yoga", "Stress Recovery"],
    showPricing: false,
    rateRange: { min: 65, max: 85 },
    packages: [
      { name: "Single", sessions: 1, price: 85, note: "" },
      { name: "4-Week Flow", sessions: 8, price: 599, note: "Recommended" },
    ],
    rating: 4.9,
    reviews: 55,
    available: true,
    bio: "Movement should feel like medicine, not punishment. I blend yoga fundamentals with mobility science to help your body move well and feel better.",
    sessions: ["Online", "In-Home"],
    avatar: "PN",
    color: "#2E7D6A",
    media: [
      { type: "image", url: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400&q=80", caption: "Mobility flow session" },
      { type: "image", url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80", caption: "Yoga instruction" },
    ],
  },
];

const SPECIALTIES = ["All","Strength & Conditioning","Weight Loss","Mobility","Olympic Lifting","Pre/Postnatal","HIIT","Functional Fitness","Yoga"];
const SESSION_TYPES = ["All", "In-Gym", "Online", "In-Home"];

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="#F4A534"><path d="M6 1l1.3 3.9H11L8.1 7.1l1 3.9L6 8.8l-3.1 2.2 1-3.9L1 4.9h3.7z" /></svg>
);
const MapPinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
);
const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
);
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
const UploadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
);
const PlayIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
);

// ── Trainer Profile Edit Modal (Trainer side) ──────────────────────────────
function TrainerEditModal({ trainer, onClose, onSave }) {
  const [localTrainer, setLocalTrainer] = useState({ ...trainer });
  const [mediaList, setMediaList] = useState([...(trainer.media || [])]);
  const [activeTab, setActiveTab] = useState("pricing");
  const fileInputRef = useRef();

  const update = (key, val) => setLocalTrainer(prev => ({ ...prev, [key]: val }));
  const updatePkg = (i, key, val) => {
    const pkgs = [...localTrainer.packages];
    pkgs[i] = { ...pkgs[i], [key]: key === "sessions" || key === "price" ? Number(val) : val };
    update("packages", pkgs);
  };
  const addPkg = () => update("packages", [...localTrainer.packages, { name: "New Package", sessions: 4, price: 0, note: "" }]);
  const removePkg = (i) => update("packages", localTrainer.packages.filter((_, idx) => idx !== i));

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const isVideo = file.type.startsWith("video/");
      const url = URL.createObjectURL(file);
      setMediaList(prev => [...prev, { type: isVideo ? "video" : "image", url, caption: file.name.replace(/\.[^.]+$/, "") }]);
    });
  };

  const updateCaption = (i, val) => {
    const m = [...mediaList];
    m[i] = { ...m[i], caption: val };
    setMediaList(m);
  };
  const removeMedia = (i) => setMediaList(prev => prev.filter((_, idx) => idx !== i));

  const handleSave = () => {
    onSave({ ...localTrainer, media: mediaList });
    onClose();
  };

  const tabStyle = (t) => ({
    flex: 1, padding: "10px 0", border: "none", background: "none", cursor: "pointer",
    fontSize: "13px", fontFamily: "sans-serif", fontWeight: "600",
    color: activeTab === t ? trainer.color : "#999",
    borderBottom: activeTab === t ? `2px solid ${trainer.color}` : "2px solid transparent",
    marginBottom: "-2px", textTransform: "capitalize",
  });

  const inputStyle = {
    width: "100%", padding: "9px 12px", border: "1.5px solid #E0E0E0",
    borderRadius: "9px", fontSize: "13px", fontFamily: "sans-serif",
    outline: "none", boxSizing: "border-box", background: "#fff",
  };
  const labelStyle = { fontSize: "11px", fontWeight: "700", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "sans-serif", display: "block", marginBottom: "5px" };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100, padding: "20px" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "20px", width: "100%", maxWidth: "560px", maxHeight: "92vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ height: "6px", background: trainer.color, borderRadius: "20px 20px 0 0" }} />
        <div style={{ padding: "20px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700" }}>Edit Profile — {trainer.name}</div>
            <button onClick={onClose} style={{ background: "#F5F5F5", border: "none", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><XIcon /></button>
          </div>
          <div style={{ display: "flex", borderBottom: "2px solid #F0F0F0" }}>
            {["pricing", "media"].map(t => <button key={t} style={tabStyle(t)} onClick={() => setActiveTab(t)}>{t}</button>)}
          </div>
        </div>

        <div style={{ padding: "20px 24px 24px" }}>

          {/* ── PRICING TAB ── */}
          {activeTab === "pricing" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Show pricing toggle */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#F8F8F8", borderRadius: "12px", padding: "14px 16px" }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "600", fontFamily: "sans-serif", color: "#111" }}>Display pricing publicly</div>
                  <div style={{ fontSize: "12px", color: "#888", fontFamily: "sans-serif", marginTop: "2px" }}>Clients will see your rates on your profile</div>
                </div>
                <div onClick={() => update("showPricing", !localTrainer.showPricing)} style={{
                  width: "44px", height: "24px", borderRadius: "12px",
                  background: localTrainer.showPricing ? trainer.color : "#CCC",
                  cursor: "pointer", position: "relative", transition: "background 0.2s",
                }}>
                  <div style={{
                    position: "absolute", top: "3px",
                    left: localTrainer.showPricing ? "23px" : "3px",
                    width: "18px", height: "18px", borderRadius: "50%",
                    background: "#fff", transition: "left 0.2s",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                  }} />
                </div>
              </div>

              {/* Rate range */}
              <div>
                <label style={labelStyle}>Session Rate Range</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "4px", fontFamily: "sans-serif" }}>Min ($/session)</div>
                    <input type="number" value={localTrainer.rateRange.min} onChange={e => update("rateRange", { ...localTrainer.rateRange, min: Number(e.target.value) })} style={inputStyle} />
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "4px", fontFamily: "sans-serif" }}>Max ($/session)</div>
                    <input type="number" value={localTrainer.rateRange.max} onChange={e => update("rateRange", { ...localTrainer.rateRange, max: Number(e.target.value) })} style={inputStyle} />
                  </div>
                </div>
              </div>

              {/* Packages */}
              <div>
                <label style={labelStyle}>Packages / Bundles</label>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {localTrainer.packages.map((pkg, i) => (
                    <div key={i} style={{ background: "#F8F8F8", borderRadius: "12px", padding: "14px", position: "relative" }}>
                      <button onClick={() => removePkg(i)} style={{ position: "absolute", top: "10px", right: "10px", background: "#FFE8E8", border: "none", borderRadius: "6px", padding: "4px 6px", cursor: "pointer", display: "flex", alignItems: "center" }}><TrashIcon /></button>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 80px", gap: "8px", marginBottom: "8px" }}>
                        <div>
                          <div style={{ fontSize: "11px", color: "#888", marginBottom: "3px", fontFamily: "sans-serif" }}>Package Name</div>
                          <input value={pkg.name} onChange={e => updatePkg(i, "name", e.target.value)} style={inputStyle} />
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", color: "#888", marginBottom: "3px", fontFamily: "sans-serif" }}>Sessions</div>
                          <input type="number" value={pkg.sessions} onChange={e => updatePkg(i, "sessions", e.target.value)} style={inputStyle} />
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", color: "#888", marginBottom: "3px", fontFamily: "sans-serif" }}>Price ($)</div>
                          <input type="number" value={pkg.price} onChange={e => updatePkg(i, "price", e.target.value)} style={inputStyle} />
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: "11px", color: "#888", marginBottom: "3px", fontFamily: "sans-serif" }}>Tag / Note (optional)</div>
                        <input value={pkg.note} onChange={e => updatePkg(i, "note", e.target.value)} placeholder="e.g. Most popular" style={inputStyle} />
                      </div>
                    </div>
                  ))}
                  <button onClick={addPkg} style={{ border: `1.5px dashed ${trainer.color}`, background: "none", borderRadius: "10px", padding: "10px", cursor: "pointer", color: trainer.color, fontSize: "13px", fontWeight: "600", fontFamily: "sans-serif" }}>
                    + Add Package
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── MEDIA TAB ── */}
          {activeTab === "media" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ fontSize: "13px", color: "#666", fontFamily: "sans-serif", lineHeight: 1.6 }}>
                Upload photos and videos of client sessions, transformations, or your training style. These appear in your public profile.
              </div>

              {/* Upload zone */}
              <div
                onClick={() => fileInputRef.current.click()}
                style={{
                  border: `2px dashed ${trainer.color}40`, borderRadius: "14px",
                  padding: "28px", textAlign: "center", cursor: "pointer",
                  background: `${trainer.color}08`, transition: "background 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = `${trainer.color}14`}
                onMouseLeave={e => e.currentTarget.style.background = `${trainer.color}08`}
              >
                <div style={{ color: trainer.color, marginBottom: "8px", display: "flex", justifyContent: "center" }}><UploadIcon /></div>
                <div style={{ fontFamily: "sans-serif", fontSize: "14px", fontWeight: "600", color: "#333" }}>Click to upload photos or videos</div>
                <div style={{ fontSize: "12px", color: "#999", marginTop: "4px", fontFamily: "sans-serif" }}>JPG, PNG, MP4 — up to 50MB each</div>
                <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple style={{ display: "none" }} onChange={handleFileUpload} />
              </div>

              {/* Media grid */}
              {mediaList.length > 0 && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  {mediaList.map((item, i) => (
                    <div key={i} style={{ borderRadius: "12px", overflow: "hidden", border: "1.5px solid #ECECEC", background: "#F8F8F8" }}>
                      <div style={{ position: "relative", height: "110px", background: "#222", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {item.type === "video" ? (
                          <>
                            <video src={item.url} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
                            <div style={{ position: "absolute" }}><PlayIcon /></div>
                          </>
                        ) : (
                          <img src={item.url} alt={item.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        )}
                        <button onClick={() => removeMedia(i)} style={{
                          position: "absolute", top: "6px", right: "6px",
                          background: "rgba(0,0,0,0.6)", border: "none", borderRadius: "6px",
                          padding: "4px 6px", cursor: "pointer", color: "#fff",
                          display: "flex", alignItems: "center",
                        }}><TrashIcon /></button>
                        <span style={{ position: "absolute", top: "6px", left: "8px", fontSize: "10px", background: "rgba(0,0,0,0.55)", color: "#fff", padding: "2px 7px", borderRadius: "10px", fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.type}</span>
                      </div>
                      <div style={{ padding: "8px" }}>
                        <input
                          value={item.caption}
                          onChange={e => updateCaption(i, e.target.value)}
                          placeholder="Add a caption..."
                          style={{ ...inputStyle, fontSize: "12px", padding: "6px 10px" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <button onClick={handleSave} style={{
            marginTop: "20px", width: "100%", background: trainer.color, color: "#fff",
            border: "none", borderRadius: "12px", padding: "14px", fontSize: "14px",
            fontWeight: "700", fontFamily: "sans-serif", cursor: "pointer",
          }}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Client-facing Trainer Modal ────────────────────────────────────────────
function Modal({ trainer, onClose, onEditOpen }) {
  const [tab, setTab] = useState("about");
  const [booked, setBooked] = useState(false);
  const [msgSent, setMsgSent] = useState(false);
  const [msg, setMsg] = useState("");
  const [selectedPkg, setSelectedPkg] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  if (!trainer) return null;

  const tabs = ["about", "pricing", "media", "book", "message"];

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
      {lightbox !== null && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 1200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {trainer.media[lightbox]?.type === "video"
            ? <video src={trainer.media[lightbox].url} controls autoPlay style={{ maxWidth: "90vw", maxHeight: "85vh", borderRadius: "10px" }} />
            : <img src={trainer.media[lightbox]?.url} alt="" style={{ maxWidth: "90vw", maxHeight: "85vh", borderRadius: "10px", objectFit: "contain" }} />
          }
        </div>
      )}

      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "20px", width: "100%", maxWidth: "540px", maxHeight: "91vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ height: "7px", background: trainer.color, borderRadius: "20px 20px 0 0" }} />
        <div style={{ padding: "22px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: trainer.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700" }}>{trainer.avatar}</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: "700" }}>{trainer.name}</div>
                <div style={{ fontSize: "13px", color: "#666", fontFamily: "sans-serif" }}>{trainer.title}</div>
                <div style={{ display: "flex", gap: "4px", alignItems: "center", marginTop: "3px" }}>
                  <StarIcon /><span style={{ fontSize: "13px", fontWeight: "600", fontFamily: "sans-serif" }}>{trainer.rating}</span>
                  <span style={{ fontSize: "12px", color: "#999", fontFamily: "sans-serif" }}>({trainer.reviews})</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button onClick={() => onEditOpen(trainer)} style={{ background: "#F0F0F0", border: "none", borderRadius: "8px", padding: "7px 12px", fontSize: "12px", fontWeight: "600", fontFamily: "sans-serif", cursor: "pointer", color: "#444" }}>
                ✏️ Edit
              </button>
              <button onClick={onClose} style={{ background: "#F5F5F5", border: "none", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><XIcon /></button>
            </div>
          </div>

          <div style={{ display: "flex", borderBottom: "2px solid #F0F0F0", marginTop: "18px", overflowX: "auto" }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flexShrink: 0, padding: "9px 12px", border: "none", background: "none", cursor: "pointer",
                fontSize: "12px", fontFamily: "sans-serif", fontWeight: "600",
                color: tab === t ? trainer.color : "#999",
                borderBottom: tab === t ? `2px solid ${trainer.color}` : "2px solid transparent",
                marginBottom: "-2px", textTransform: "capitalize",
              }}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: "20px 24px 28px" }}>

          {/* ABOUT */}
          {tab === "about" && (
            <div>
              <p style={{ fontSize: "14px", color: "#444", lineHeight: "1.7", fontFamily: "sans-serif", marginBottom: "18px" }}>{trainer.bio}</p>
              <div style={{ marginBottom: "14px" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", color: "#999", letterSpacing: "0.1em", fontFamily: "sans-serif", textTransform: "uppercase", marginBottom: "8px" }}>Specialties</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {trainer.specialty.map(s => <span key={s} style={{ fontSize: "12px", padding: "4px 12px", background: `${trainer.color}15`, color: trainer.color, borderRadius: "20px", fontFamily: "sans-serif", fontWeight: "500" }}>{s}</span>)}
                </div>
              </div>
              <div style={{ marginBottom: "14px" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", color: "#999", letterSpacing: "0.1em", fontFamily: "sans-serif", textTransform: "uppercase", marginBottom: "8px" }}>Session Types</div>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {trainer.sessions.map(s => <span key={s} style={{ fontSize: "13px", color: "#333", fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: "4px" }}><CheckIcon />{s}</span>)}
                </div>
              </div>
              {trainer.gymAffiliated && (
                <div style={{ background: "#F8F8F8", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#555", fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: "8px" }}>
                  🏋️ Affiliated with <strong>{trainer.gym}</strong>
                </div>
              )}
            </div>
          )}

          {/* PRICING */}
          {tab === "pricing" && (
            <div>
              {!trainer.showPricing ? (
                <div style={{ textAlign: "center", padding: "32px 0" }}>
                  <div style={{ fontSize: "32px", marginBottom: "10px" }}>🔒</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: "700", marginBottom: "8px" }}>Pricing on request</div>
                  <div style={{ fontSize: "14px", color: "#777", fontFamily: "sans-serif" }}>This trainer prefers to discuss rates directly. Send them a message to get started.</div>
                  <button onClick={() => setTab("message")} style={{ marginTop: "16px", background: trainer.color, color: "#fff", border: "none", borderRadius: "10px", padding: "11px 22px", fontSize: "13px", fontWeight: "700", fontFamily: "sans-serif", cursor: "pointer" }}>
                    Send a Message
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ background: `${trainer.color}10`, borderRadius: "12px", padding: "14px 16px" }}>
                    <div style={{ fontSize: "11px", fontWeight: "700", color: trainer.color, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: "4px" }}>Session Rate</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: "900", color: "#111" }}>
                      ${trainer.rateRange.min}–${trainer.rateRange.max}
                      <span style={{ fontSize: "14px", color: "#888", fontFamily: "sans-serif", fontWeight: "400" }}> / session</span>
                    </div>
                    <div style={{ fontSize: "12px", color: "#777", fontFamily: "sans-serif", marginTop: "2px" }}>Rate varies by session type</div>
                  </div>

                  <div style={{ fontSize: "11px", fontWeight: "700", color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "sans-serif" }}>Packages & Bundles</div>

                  {trainer.packages.map((pkg, i) => (
                    <div key={i} onClick={() => setSelectedPkg(i)} style={{
                      border: `2px solid ${selectedPkg === i ? trainer.color : "#E8E8E8"}`,
                      borderRadius: "13px", padding: "14px 16px", cursor: "pointer",
                      background: selectedPkg === i ? `${trainer.color}08` : "#fff",
                      transition: "all 0.15s",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{
                          width: "18px", height: "18px", borderRadius: "50%",
                          border: `2px solid ${selectedPkg === i ? trainer.color : "#CCC"}`,
                          background: selectedPkg === i ? trainer.color : "transparent",
                          flexShrink: 0,
                        }} />
                        <div>
                          <div style={{ fontSize: "14px", fontWeight: "700", fontFamily: "sans-serif", color: "#111" }}>{pkg.name}</div>
                          <div style={{ fontSize: "12px", color: "#777", fontFamily: "sans-serif" }}>{pkg.sessions} session{pkg.sessions !== 1 ? "s" : ""}{pkg.note ? ` · ${pkg.note}` : ""}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: "700", color: "#111" }}>${pkg.price}</div>
                        {pkg.sessions > 1 && <div style={{ fontSize: "11px", color: "#999", fontFamily: "sans-serif" }}>${(pkg.price / pkg.sessions).toFixed(0)}/ea</div>}
                      </div>
                    </div>
                  ))}

                  <button onClick={() => setTab("book")} style={{ background: trainer.color, color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", fontFamily: "sans-serif", cursor: "pointer", marginTop: "4px" }}>
                    Book — {trainer.packages[selectedPkg]?.name} (${trainer.packages[selectedPkg]?.price})
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MEDIA */}
          {tab === "media" && (
            <div>
              {(!trainer.media || trainer.media.length === 0) ? (
                <div style={{ textAlign: "center", padding: "40px 0", color: "#999" }}>
                  <div style={{ fontSize: "32px", marginBottom: "10px" }}>📷</div>
                  <div style={{ fontFamily: "sans-serif", fontSize: "14px" }}>No photos or videos yet</div>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {trainer.media.map((item, i) => (
                    <div key={i} onClick={() => setLightbox(i)} style={{ borderRadius: "12px", overflow: "hidden", cursor: "pointer", position: "relative", background: "#111", aspectRatio: "4/3" }}>
                      {item.type === "video" ? (
                        <>
                          <video src={item.url} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }} />
                          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><PlayIcon /></div>
                        </>
                      ) : (
                        <img src={item.url} alt={item.caption} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
                          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                        />
                      )}
                      {item.caption && (
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.65))", padding: "18px 10px 8px", color: "#fff", fontSize: "11px", fontFamily: "sans-serif" }}>{item.caption}</div>
                      )}
                      <span style={{ position: "absolute", top: "6px", left: "8px", fontSize: "9px", background: "rgba(0,0,0,0.5)", color: "#fff", padding: "2px 7px", borderRadius: "10px", fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* BOOK */}
          {tab === "book" && (
            <div>
              {booked ? (
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>🎉</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>You're booked!</div>
                  <div style={{ fontSize: "14px", color: "#666", fontFamily: "sans-serif" }}>{trainer.name} will confirm your session shortly.{trainer.gymAffiliated && <><br />Head to <strong>{trainer.gym}</strong> or check your email.</>}</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {!trainer.available && <div style={{ background: "#FFF8F0", border: "1px solid #F4A534", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#B07A10", fontFamily: "sans-serif" }}>⚠️ This trainer's schedule is currently full. You can still send a request.</div>}
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Package</label>
                    <select style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none" }} value={selectedPkg} onChange={e => setSelectedPkg(Number(e.target.value))}>
                      {trainer.packages.map((pkg, i) => <option key={i} value={i}>{pkg.name} — ${pkg.price} ({pkg.sessions} session{pkg.sessions !== 1 ? "s" : ""})</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Session Type</label>
                    <select style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none" }}>
                      {trainer.sessions.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Preferred Date</label>
                    <input type="date" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Preferred Time</label>
                    <select style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none" }}>
                      <option>Morning (7am–12pm)</option><option>Afternoon (12pm–5pm)</option><option>Evening (5pm–9pm)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Your Goal (optional)</label>
                    <input type="text" placeholder="e.g. lose 15 lbs, train for a 5K..." style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <button onClick={() => setBooked(true)} style={{ background: trainer.color, color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", fontFamily: "sans-serif", cursor: "pointer", marginTop: "4px" }}>
                    Request — {trainer.packages[selectedPkg]?.name} (${trainer.packages[selectedPkg]?.price})
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MESSAGE */}
          {tab === "message" && (
            <div>
              {msgSent ? (
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>✉️</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>Message sent!</div>
                  <div style={{ fontSize: "14px", color: "#666", fontFamily: "sans-serif" }}>{trainer.name} usually responds within 24 hours.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Your Name</label>
                    <input type="text" placeholder="First and last name" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Email</label>
                    <input type="email" placeholder="you@email.com" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", fontWeight: "600", color: "#555", fontFamily: "sans-serif", display: "block", marginBottom: "6px" }}>Message</label>
                    <textarea rows={5} value={msg} onChange={e => setMsg(e.target.value)} placeholder={`Hi ${trainer.name.split(" ")[0]}, I'm interested in training with you...`} style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: "10px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                  </div>
                  <button onClick={() => setMsgSent(true)} style={{ background: trainer.color, color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontSize: "14px", fontWeight: "700", fontFamily: "sans-serif", cursor: "pointer" }}>Send Message</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Trainer Card ───────────────────────────────────────────────────────────
function TrainerCard({ trainer, onClick }) {
  return (
    <div onClick={() => onClick(trainer)} style={{ background: "#fff", border: "1.5px solid #ECECEC", borderRadius: "16px", overflow: "hidden", cursor: "pointer", transition: "transform 0.18s ease, box-shadow 0.18s ease", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.10)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)"; }}
    >
      <div style={{ height: "6px", background: trainer.color }} />
      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "14px" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: trainer.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: "700", flexShrink: 0 }}>{trainer.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: "700", color: "#111" }}>{trainer.name}</span>
              {!trainer.available && <span style={{ fontSize: "10px", background: "#F5F5F5", color: "#888", padding: "2px 8px", borderRadius: "20px", fontFamily: "sans-serif" }}>Full</span>}
            </div>
            <div style={{ fontSize: "12px", color: "#666", fontFamily: "sans-serif", marginTop: "2px" }}>{trainer.title}</div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", color: "#888", fontSize: "12px", fontFamily: "sans-serif" }}>
              <MapPinIcon />{trainer.gymAffiliated ? trainer.gym : trainer.location}
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            {trainer.showPricing ? (
              <>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: "700", color: "#111" }}>${trainer.rateRange.min}–${trainer.rateRange.max}</div>
                <div style={{ fontSize: "10px", color: "#999", fontFamily: "sans-serif" }}>/session</div>
              </>
            ) : (
              <div style={{ fontSize: "11px", color: "#999", fontFamily: "sans-serif", background: "#F5F5F5", padding: "4px 8px", borderRadius: "8px" }}>On request</div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "12px" }}>
          <StarIcon /><span style={{ fontSize: "13px", fontWeight: "600", color: "#111", fontFamily: "sans-serif" }}>{trainer.rating}</span>
          <span style={{ fontSize: "12px", color: "#999", fontFamily: "sans-serif" }}>({trainer.reviews} reviews)</span>
          {trainer.media?.length > 0 && <span style={{ marginLeft: "auto", fontSize: "11px", color: "#999", fontFamily: "sans-serif" }}>📷 {trainer.media.length}</span>}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
          {trainer.specialty.slice(0, 3).map(s => <span key={s} style={{ fontSize: "11px", padding: "3px 10px", background: `${trainer.color}15`, color: trainer.color, borderRadius: "20px", fontFamily: "sans-serif", fontWeight: "500" }}>{s}</span>)}
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {trainer.sessions.map(s => <span key={s} style={{ fontSize: "11px", color: "#555", fontFamily: "sans-serif", display: "flex", alignItems: "center", gap: "3px" }}><CheckIcon />{s}</span>)}
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [trainers, setTrainers] = useState(TRAINERS);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [sessionType, setSessionType] = useState("All");
  const [gymOnly, setGymOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);

  const handleSave = (updated) => {
    setTrainers(prev => prev.map(t => t.id === updated.id ? updated : t));
    setSelected(updated);
  };

  const filtered = trainers.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.specialty.some(s => s.toLowerCase().includes(q)) || (t.gym && t.gym.toLowerCase().includes(q));
    const matchSpecialty = specialty === "All" || t.specialty.includes(specialty);
    const matchSession = sessionType === "All" || t.sessions.includes(sessionType);
    const matchGym = !gymOnly || t.gymAffiliated;
    const matchAvail = !availableOnly || t.available;
    return matchSearch && matchSpecialty && matchSession && matchGym && matchAvail;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#F8F6F2", fontFamily: "sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={{ background: "#0F1A14", color: "#fff", padding: "56px 24px 48px", textAlign: "center" }}>
        <div style={{ fontSize: "11px", letterSpacing: "0.2em", color: "#5A8A6A", fontWeight: "600", textTransform: "uppercase", marginBottom: "16px" }}>The Trainer Marketplace</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 52px)", fontWeight: "900", margin: "0 0 16px", lineHeight: 1.1 }}>
          Find a trainer who<br /><span style={{ color: "#5A8A6A" }}>actually gets you.</span>
        </h1>
        <p style={{ color: "#9AB0A0", fontSize: "16px", margin: "0 auto 32px", maxWidth: "480px", lineHeight: 1.6 }}>Browse gym-affiliated and independent trainers. Filter by specialty, session type, and availability.</p>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, specialty, or gym..." style={{ width: "100%", padding: "16px 20px", borderRadius: "14px", border: "none", fontSize: "15px", fontFamily: "sans-serif", outline: "none", boxSizing: "border-box", background: "#1C2B22", color: "#fff" }} />
        </div>
      </div>

      <div style={{ background: "#fff", borderBottom: "1.5px solid #ECECEC", padding: "14px 24px", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", minWidth: "max-content", maxWidth: "1100px", margin: "0 auto" }}>
          <select value={specialty} onChange={e => setSpecialty(e.target.value)} style={{ padding: "8px 14px", border: "1.5px solid #E0E0E0", borderRadius: "8px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", background: "#fff" }}>
            {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sessionType} onChange={e => setSessionType(e.target.value)} style={{ padding: "8px 14px", border: "1.5px solid #E0E0E0", borderRadius: "8px", fontSize: "13px", fontFamily: "sans-serif", outline: "none", background: "#fff" }}>
            {SESSION_TYPES.map(s => <option key={s}>{s}</option>)}
          </select>
          {[{ label: "Gym-Affiliated", state: gymOnly, set: setGymOnly }, { label: "Available Now", state: availableOnly, set: setAvailableOnly }].map(({ label, state, set }) => (
            <button key={label} onClick={() => set(!state)} style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontFamily: "sans-serif", cursor: "pointer", fontWeight: "600", border: `1.5px solid ${state ? "#2D6A4F" : "#E0E0E0"}`, background: state ? "#2D6A4F" : "#fff", color: state ? "#fff" : "#555", transition: "all 0.15s" }}>{label}</button>
          ))}
          <span style={{ marginLeft: "auto", fontSize: "13px", color: "#999", whiteSpace: "nowrap" }}>{filtered.length} trainer{filtered.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#999" }}>
            <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔍</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#555", marginBottom: "8px" }}>No trainers found</div>
            <div style={{ fontSize: "14px" }}>Try adjusting your filters.</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {filtered.map(t => <TrainerCard key={t.id} trainer={t} onClick={setSelected} />)}
          </div>
        )}
      </div>

      {selected && (
        <Modal
          trainer={selected}
          onClose={() => setSelected(null)}
          onEditOpen={(t) => { setEditing(t); }}
        />
      )}
      {editing && (
        <TrainerEditModal
          trainer={editing}
          onClose={() => setEditing(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
