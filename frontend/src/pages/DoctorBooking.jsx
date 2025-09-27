import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import { useSelector } from "react-redux";

const DoctorBooking = () => {
  const { id } = useParams(); // doctorId
  const [date, setDate] = useState("");
  const token = useSelector(state=>state.user.token);
  const navigate = useNavigate();

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/bookings/", { doctorId: id, date }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Booking created!");
      navigate("/symptoms");
    } catch(err){
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div style={{maxWidth:"400px", margin:"50px auto"}}>
      <h2>Book Doctor</h2>
      <form onSubmit={handleBooking}>
        <input
          type="datetime-local"
          value={date}
          onChange={e=>setDate(e.target.value)}
        />
        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default DoctorBooking;
