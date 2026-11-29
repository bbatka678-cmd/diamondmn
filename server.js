
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DiamondMN API is running!");
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    store: "DiamondMN"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`DiamondMN API running on port ${PORT}`);
});
