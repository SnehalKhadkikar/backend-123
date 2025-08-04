const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');

const app = express();
const PORT = 8000;
const path = require("path");
app.use(cors());

// Middleware to parse JSON 
app.use(express.json());

// Static folder for image access
app.use("/uploads", express.static("uploads")); //  allow access to uploaded files

const mongoURL = "mongodb+srv://snehalkhadkikar:mahiswami@cluster0.zh0a5xt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose
.connect(mongoURL)
.then(() => {
  console.log("MongoDB Connected!");
})
.catch((err) => {
  console.error("MongoDB Connection Error!")
});

// Import routes
const videoUploadRoute = require("./Routes/videoUpload");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", videoUploadRoute);

// Image upload route
const uploadRoute = require("./Routes/upload"); //  import upload route
app.use("/api", uploadRoute); //  mount it on /api/upload

app.use(express.json());

const authRoute = require("./Routes/auth");
app.use("/api", authRoute);

const userRoutes = require("./Routes/userRoutes");
app.use("/api",userRoutes);

app.get("/",(req,res)=>{
  res.send("API is working Fine");
})

app.listen(PORT, () => {
  console.log("hello Server running on http://localhost:"+PORT);
});