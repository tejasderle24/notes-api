import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import noteRoutes from "./routes/note.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection
connectDB();

// cors
app.use(cors())

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}))

// Routes
app.use("/api/notes", noteRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Notes API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
