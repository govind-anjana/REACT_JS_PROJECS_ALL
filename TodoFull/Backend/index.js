import express from 'express';
import cors from 'cors';
import ConnectedData from './config/db.js';
import router from './Routes/UserRoutes.js';
const app=express();
const PORT=4000;
app.use(cors())
app.use(express.json());
    ConnectedData()
app.use("/",router);

app.listen(PORT,()=>{
    console.log(`Server Start :http://localhost:${PORT}`)
})