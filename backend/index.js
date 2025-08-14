import express from 'express';
import db from './config/Database.js';
import router from './routes/index.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';

dotenv.config();

const app = express();

try{
    await db.authenticate();
    console.log("database connection");
}catch(error){
    console.log(error);
}

app.use(cors())
app.use(cookieParser());
app.use(express.json());
app.use(router);


app.listen(5000, ()=>{
    console.log("server running on port 5000");
})