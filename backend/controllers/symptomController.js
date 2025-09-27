const symptomData = {
  "fever": {
    "conditions": [{"name":"Viral infection","probability":0.6},{"name":"Common cold","probability":0.3}],
    "specialty": "General Physician",
    "severity": "moderate",
    "advice": ["Rest", "Drink fluids", "Paracetamol if high fever"]
  },
  "cough": {
    "conditions":[{"name":"Bronchitis","probability":0.4},{"name":"Common cold","probability":0.5}],
    "specialty": "Pulmonologist",
    "severity":"mild",
    "advice": ["Warm water", "Salt gargle", "See doctor if lasts >2 weeks"]
  },
  "chest pain": {
    "conditions":[{"name":"Angina","probability":0.5},{"name":"Gastric reflux","probability":0.3}],
    "specialty":"Cardiologist",
    "severity":"severe",
    "advice":["Go to emergency if severe", "Call ambulance if breathless"]
  },
  "headache": {
    "conditions":[{"name":"Migraine","probability":0.45},{"name":"Tension headache","probability":0.4}],
    "specialty":"Neurologist",
    "severity":"mild",
    "advice":["Rest in dark room", "OTC painkiller"]
  }
};

exports.checkSymptoms = async (req,res)=>{
  try{
    const { symptoms } = req.body; // ["fever","cough"]
    if(!symptoms || !symptoms.length) 
      return res.status(400).json({msg:"No symptoms provided"});

    // Map symptoms to their data
    let results = symptoms.map(s=>{
      s = s.toLowerCase().trim();
      if(symptomData[s]){
        return { symptom: s, ...symptomData[s] }
      } else {
        return { symptom: s, message: "No data available" };
      }
    });

    res.json({ results }); // doctor suggestion removed
  } catch(err){
    console.error(err);
    res.status(500).json({msg:"Server error"});
  }
}
