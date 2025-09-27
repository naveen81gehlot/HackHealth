const About = () => {
  return (
    <div style={{maxWidth:"800px", margin:"50px auto", padding:"20px"}}>
      <h1 style={{color:"#1976d2"}}>About HealthCare AI</h1>
      <p>
        HealthCare AI is a smart platform designed to make healthcare accessible and easy for everyone.
        Patients can enter their symptoms and receive AI-driven suggestions along with a list of relevant doctors.
        Booking an appointment is simple and convenient.
      </p>
      <p>
        Doctors can register on the platform, manage their profiles, view appointments, and accept or reject bookings.
        This ensures seamless communication between patients and healthcare professionals.
      </p>
      <div className="card">
        <h3>Mission</h3>
        <p>To provide instant, AI-powered healthcare guidance and connect patients with expert doctors efficiently.</p>
      </div>
      <div className="card">
        <h3>Vision</h3>
        <p>Make healthcare smart, accessible, and personalized for everyone.</p>
      </div>
    </div>
  );
};

export default About;
