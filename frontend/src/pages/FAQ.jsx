import { useState } from "react";

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const faqs = [
    { q: "How do I register?", a: "Click on Register from the homepage, fill in your details, and select your role (Patient/Doctor)." },
    { q: "How do I check symptoms?", a: "Login as a patient, go to Symptom Checker, enter your symptoms, and get suggestions." },
    { q: "How do I book a doctor?", a: "After symptom suggestions, select a suggested doctor and choose a date/time to book." },
    { q: "How do doctors manage appointments?", a: "Doctors login to their dashboard, view bookings, and accept or reject appointments." },
    { q: "Is my data secure?", a: "Yes, all user data is stored securely and tokens are used for authentication." },
  ];

  return (
    <div style={{maxWidth:"800px", margin:"50px auto"}}>
      <h1 style={{color:"#1976d2"}}>Frequently Asked Questions</h1>
      {faqs.map((faq, idx) => (
        <div key={idx} className="card" onClick={()=>setOpen(open===idx?null:idx)} style={{cursor:"pointer"}}>
          <h3>{faq.q}</h3>
          {open===idx && <p>{faq.a}</p>}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
