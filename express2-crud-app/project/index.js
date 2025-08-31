const express = require("express")
const app = express()
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const productRoutes = require("./routes/productRoutes");
const checkDate = require("./middleware/checkDate");

app.use(express.json());
app.use(express.urlencoded());
app.use(cors());
app.use(checkDate);
app.use("/product",productRoutes);

const port = process.env.PORT || 4000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})