import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", paddingBottom: "100px", backgroundColor: "#f5f7fa" }}>

      {/* Hero Section */}
      <section style={{
        textAlign: "center",
        padding: "120px 20px",
        background: "linear-gradient(135deg, #42a5f5, #1976d2)",
        color: "#fff",
        borderBottomLeftRadius: "40px",
        borderBottomRightRadius: "40px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
      }}>
        <h1 style={{
          fontSize: "52px",
          fontWeight: "800",
          marginBottom: "20px",
          lineHeight: "1.2",
          textShadow: "1px 1px 6px rgba(0,0,0,0.3)"
        }}>
          HealthCare AI
        </h1>
        <p style={{
          fontSize: "20px",
          maxWidth: "650px",
          margin: "0 auto 35px auto",
          lineHeight: "1.6"
        }}>
          AI-powered platform to check symptoms, get health suggestions, and book expert doctors instantly.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "20px" }}>
          <button 
            onClick={() => navigate("/register")}
            style={{
              padding: "12px 28px",
              width: "150px",
              fontSize: "16px",
              borderRadius: "25px",
              border: "none",
              background: "linear-gradient(90deg, #ff8a65, #ff7043)",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "700",
              boxShadow: "0 4px 15px rgba(255,112,67,0.4)",
              transition: "all 0.3s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            Register
          </button>
          <button 
            onClick={() => navigate("/login")}
            style={{
              padding: "12px 28px",
              width: "150px",
              fontSize: "16px",
              borderRadius: "25px",
              border: "2px solid #fff",
              backgroundColor: "transparent",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "700",
              transition: "all 0.3s"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.color = "#1976d2";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#fff";
            }}
          >
            Login
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "36px", color: "#1976d2", marginBottom: "50px", fontWeight: "700" }}>Our Features</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}>
          {features.map((f, i) => (
            <div 
              key={i} 
              style={{
                padding: "30px 20px",
                borderRadius: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transition: "all 0.3s",
                cursor: "pointer"
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-8px) scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0) scale(1)"}
            >
              <div style={{
                fontSize: "30px",
                marginBottom: "15px",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #42a5f5, #1976d2)",
                color: "#fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}>{f.icon}</div>
              <h3 style={{ fontSize: "20px", marginBottom: "12px", color: "#1976d2", fontWeight: "600" }}>{f.title}</h3>
              <p style={{ fontSize: "16px", color: "#555" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

// Feature Data
const features = [
  { icon: "🧠", title: "AI Symptom Checker", desc: "Get instant AI-based suggestions for your symptoms." },
  { icon: "👨‍⚕️", title: "Right Doctor Suggestions", desc: "We suggest specialized doctors for your condition." },
  { icon: "📅", title: "Easy Appointment Booking", desc: "Book appointments quickly and hassle-free." },
  { icon: "📊", title: "Doctor Dashboard", desc: "Doctors can efficiently manage their appointments." },
];

export default Home;
