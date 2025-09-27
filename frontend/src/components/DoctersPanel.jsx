import React, { useState, useEffect } from "react";

/**
 * DoctorsPanel component
 * - Shows a "View Doctors" button (what you'd show after login)
 * - Displays dummy doctor cards
 * - Allows booking via a modal (saved to localStorage)
 * - Allows viewing saved bookings
 */

const DoctorsPanel = () => {
  const [showDoctors, setShowDoctors] = useState(false);
  const [doctors] = useState(dummyDoctors); // dummy data
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [bookings, setBookings] = useState([]);
  const [showBookings, setShowBookings] = useState(false);

  useEffect(() => {
    // load bookings from localStorage on mount
    const saved = localStorage.getItem("hc_bookings");
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    // persist bookings
    localStorage.setItem("hc_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const openBooking = (doc) => {
    setSelectedDoctor(doc);
    setBookingDate("");
    setBookingTime("");
  };

  const confirmBooking = () => {
    if (!bookingDate || !bookingTime) {
      alert("Please select both date and time.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      speciality: selectedDoctor.speciality,
      date: bookingDate,
      time: bookingTime,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedDoctor(null);
    alert(`Booking confirmed with Dr. ${newBooking.doctorName} on ${newBooking.date} at ${newBooking.time}`);
  };

  const cancelBooking = (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", padding: 24, background: "#f6f8fb", minHeight: "80vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h1 style={{ color: "#1976d2", marginBottom: 8 }}>Welcome back 👋</h1>
        <p style={{ color: "#333", marginTop: 0 }}>Click below to see available doctors and book an appointment.</p>

        {/* Primary action buttons */}
        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          <button
            onClick={() => { setShowDoctors((s) => !s); setShowBookings(false); }}
            style={primaryBtnStyle}
          >
            {showDoctors ? "Hide Doctors" : "View Doctors"}
          </button>

          <button
            onClick={() => { setShowBookings((s) => !s); setShowDoctors(false); }}
            style={secondaryBtnStyle}
          >
            {showBookings ? "Hide My Bookings" : `My Bookings (${bookings.length})`}
          </button>
        </div>

        {/* Doctors Grid */}
        {showDoctors && (
          <section style={{ marginTop: 30 }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20
            }}>
              {doctors.map((doc) => (
                <div key={doc.id} style={doctorCardStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 64, height: 64, borderRadius: 12, fontSize: 28,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "linear-gradient(135deg,#42a5f5,#1976d2)", color: "#fff"
                    }}>
                      {doc.avatar}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: 18 }}>{doc.name}</h3>
                      <div style={{ color: "#666", fontSize: 14 }}>{doc.speciality}</div>
                    </div>
                  </div>

                  <p style={{ marginTop: 12, color: "#444", fontSize: 14 }}>{doc.about}</p>

                  <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                    <button
                      onClick={() => openBooking(doc)}
                      style={cardPrimaryBtnStyle}
                    >
                      Book
                    </button>
                    <button
                      onClick={() => alert(`Dr. ${doc.name}\nSpeciality: ${doc.speciality}\nExperience: ${doc.experience} yrs\nFees: ₹${doc.fees}`)}
                      style={cardSecondaryBtnStyle}
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bookings List */}
        {showBookings && (
          <section style={{ marginTop: 30 }}>
            <h2 style={{ marginTop: 0 }}>My Bookings</h2>
            {bookings.length === 0 ? (
              <div style={{ padding: 20, background: "#fff", borderRadius: 12, color: "#666" }}>No bookings yet.</div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {bookings.map((b) => (
                  <div key={b.id} style={{ background: "#fff", padding: 14, borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{b.doctorName} <span style={{ fontWeight: 500, color: "#666" }}>({b.speciality})</span></div>
                      <div style={{ color: "#444" }}>{b.date} at {b.time}</div>
                      <div style={{ color: "#999", fontSize: 12, marginTop: 6 }}>Booked on: {new Date(b.createdAt).toLocaleString()}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => alert(`Opening appointment details for ${b.doctorName}`)} style={smallBtnStyle}>Details</button>
                      <button onClick={() => cancelBooking(b.id)} style={dangerBtnStyle}>Cancel</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* Booking Modal (simple) */}
      {selectedDoctor && (
        <div style={modalBackdropStyle} onMouseDown={() => setSelectedDoctor(null)}>
          <div style={modalStyle} onMouseDown={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>Book with Dr. {selectedDoctor.name}</h3>
            <div style={{ color: "#666", marginBottom: 10 }}>{selectedDoctor.speciality} • {selectedDoctor.experience} yrs exp</div>

            <label style={labelStyle}>Select Date</label>
            <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} style={inputStyle} />

            <label style={labelStyle}>Select Time</label>
            <input type="time" value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} style={inputStyle} />

            <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
              <button onClick={() => setSelectedDoctor(null)} style={modalCancelBtn}>Cancel</button>
              <button onClick={confirmBooking} style={modalConfirmBtn}>Confirm Booking</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- Dummy data ---------- */
const dummyDoctors = [
  { id: 1, name: "Asha Verma", speciality: "General Physician", experience: 8, fees: 500, avatar: "🩺", about: "Compassionate GP helping patients with everyday health issues." },
  { id: 2, name: "Rajat Singh", speciality: "Cardiologist", experience: 12, fees: 1500, avatar: "❤️", about: "Expert in cardiac care and preventive cardiology." },
  { id: 3, name: "Meera Patel", speciality: "Dermatologist", experience: 6, fees: 800, avatar: "✨", about: "Skin specialist for acne, eczema, and cosmetic concerns." },
  { id: 4, name: "Dr. Karan Mehta", speciality: "Orthopedist", experience: 10, fees: 1200, avatar: "🦴", about: "Treats bone, joint and sports-related injuries." },
  { id: 5, name: "Sonia Rao", speciality: "Pediatrician", experience: 7, fees: 700, avatar: "🧸", about: "Child specialist focusing on growth and immunizations." },
];

/* ---------- Styles ---------- */
const primaryBtnStyle = {
  padding: "10px 18px",
  background: "linear-gradient(90deg,#42a5f5,#1976d2)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 700,
  boxShadow: "0 6px 18px rgba(25,118,210,0.18)"
};

const secondaryBtnStyle = {
  padding: "10px 18px",
  background: "#fff",
  color: "#1976d2",
  border: "1px solid #dfe9f3",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 700
};

const doctorCardStyle = {
  background: "#fff",
  padding: 18,
  borderRadius: 14,
  boxShadow: "0 10px 30px rgba(31,45,61,0.04)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: 200
};

const cardPrimaryBtnStyle = {
  padding: "8px 14px",
  background: "linear-gradient(90deg,#ff8a65,#ff7043)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 700
};

const cardSecondaryBtnStyle = {
  padding: "8px 14px",
  background: "transparent",
  color: "#1976d2",
  border: "1px solid #e6f0fb",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 700
};

const smallBtnStyle = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #e6eefb",
  background: "#fff",
  cursor: "pointer"
};

const dangerBtnStyle = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "none",
  background: "#ff6b6b",
  color: "#fff",
  cursor: "pointer"
};

const modalBackdropStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 2000
};

const modalStyle = {
  width: 360,
  maxWidth: "92%",
  background: "#fff",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 20px 50px rgba(31,45,61,0.2)"
};

const labelStyle = { marginTop: 12, display: "block", fontSize: 13, color: "#444" };
const inputStyle = { width: "100%", padding: "10px 12px", marginTop: 6, borderRadius: 8, border: "1px solid #e6eefb", outline: "none" };
const modalCancelBtn = { padding: "8px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e6eefb", cursor: "pointer" };
const modalConfirmBtn = { padding: "8px 12px", borderRadius: 10, background: "linear-gradient(90deg,#42a5f5,#1976d2)", color: "#fff", border: "none", cursor: "pointer" };

export default DoctorsPanel;
