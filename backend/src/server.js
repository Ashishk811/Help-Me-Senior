import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import mongoose from 'mongoose';
import routes from './routes/index.js';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

const app = express();
const PORT = process.env.PORT || 3000;

connectDB()
connectCloudinary()

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));


app.use('/', routes);

app.get("/", (req, res) => {
  res.send("API Working")
});

app.listen(PORT, () => console.log(`Server started on: http://localhost:${PORT}`))