import express from 'express';
import connectDb from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors'
import route from './route/routes.js';

dotenv.config();

const app = express();
app.use(cors("http://localhost:5173/"))
app.use(express.json());

const PORT = process.env.PORT;

connectDb();

app.use("/api", route);

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
});