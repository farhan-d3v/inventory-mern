import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

app.listen(process.env.PORT || 5001, ()=>{
    console.log(`Server running on port ${process.env.PORT || 5000}`);
})

export default app;
