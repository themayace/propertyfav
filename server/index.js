const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const favRoutes = require("./routes/favourites");

const app = express();

// MIDDLEWARE FIRST
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/auth", authRoutes);
app.use("/favourites", favRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server working ✅");
});

// START SERVER
app.listen(3000, () => {
  console.log("Running on port 3000");
});