// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const morgan = require('morgan');
// const connectDB = require('./config/db');

// const app = express();
// connectDB();

// app.use(express.json());
// app.use(cors());
// app.use(morgan('dev'));

// app.get('/', (req, res) => res.send('HackHealth API running'));


// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/symptom', require('./routes/symptom'));
// app.use('/api/booking', require('./routes/booking'));
// app.use('/api/doctor', require('./routes/doctor'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on ${PORT}`));



const express = require("express");
const cors = require('cors');
const app = express();
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load env variables
dotenv.config();

// Connect Database
connectDB();

// Body parser
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))

// Routes
const authRoutes = require("./routes/auth");
const doctorRoutes = require("./routes/doctor");
const bookingRoutes = require("./routes/booking");
const symptomRoutes = require("./routes/symptom");

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/symptoms", symptomRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
