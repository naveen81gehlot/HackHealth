import { useEffect, useState } from "react";
import API from "../api/api";
import { useSelector } from "react-redux";

const DoctorDashboard = () => {
  const token = useSelector(state=>state.user.token);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/doctor", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    } catch(err){
      alert("Error fetching bookings");
    }
  };

  useEffect(()=>{ fetchBookings(); }, []);

  const updateStatus = async (bookingId, status) => {
    try {
      await API.post("/bookings/status", { bookingId, status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`Booking ${status}`);
      fetchBookings();
    } catch(err){
      alert("Error updating status");
    }
  };

  return (
    <div style={{maxWidth:"600px", margin:"50px auto"}}>
      <h2>Doctor Dashboard</h2>
      {bookings.map(b => (
        <div key={b._id} className="card">
          <p>Patient: {b.patient.name}</p>
          <p>Date: {new Date(b.date).toLocaleString()}</p>
          <p>Status: {b.status}</p>
          {b.status === "pending" && (
            <>
              <button onClick={()=>updateStatus(b._id, "accepted")}>Accept</button>
              <button onClick={()=>updateStatus(b._id, "rejected")}>Reject</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default DoctorDashboard;
