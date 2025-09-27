import { useState } from "react";
import API from "../api/api"; // axios instance with baseURL
import { useSelector } from "react-redux";

const SymptomCheck = () => {
  const [symptoms, setSymptoms] = useState("");
  const [results, setResults] = useState([]);
  const token = useSelector(state => state.user?.token);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return alert("Please enter symptoms!");

    try {
      const res = await API.post("/symptoms/check",
        { symptoms: symptoms.split(",").map(s => s.trim()) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResults(res.data.results || []);
    } catch(err){
      alert(err.response?.data?.msg || "Error while checking symptoms");
    }
  };

  return (
    <div style={{maxWidth:"700px", margin:"50px auto", padding:"20px"}}>
      <h2 style={{textAlign:"center", color:"#1976d2"}}>Symptom Checker</h2>

      <form onSubmit={handleSubmit} style={{marginBottom:"20px", textAlign:"center"}}>
        <input
          type="text"
          placeholder="Enter symptoms, e.g. fever,cough"
          value={symptoms}
          onChange={e => setSymptoms(e.target.value)}
          style={{width:"80%", padding:"10px", borderRadius:"5px", border:"1px solid #ccc"}}
        />
        <button type="submit" style={{padding:"10px 20px", marginLeft:"10px", borderRadius:"5px", background:"#1976d2", color:"#fff", border:"none"}}>Check</button>
      </form>

      {results.length > 0 && (
        <div>
          <h3>Results:</h3>
          {results.map((r, idx)=>(
            <div key={idx} style={{padding:"15px", margin:"10px 0", borderRadius:"8px", boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}}>
              <h4>Symptom: {r.symptom}</h4>
              {r.message ? <p>{r.message}</p> : (
                <>
                  <p>Specialty: {r.specialty}</p>
                  <p>Severity: {r.severity}</p>
                  <p>Advice: {r.advice.join(", ")}</p>
                  <p>Possible Conditions: {r.conditions.map(c=>c.name).join(", ")}</p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SymptomCheck;
