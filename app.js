import express from "express";
import cors from "cors";
import dotenv from "dotenv";
 
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/book', bookRoutes);

const port = process.env.port  || 3000;
app.listen(port,()=>{
      console.log('Server is running on port ${PORT}');
});