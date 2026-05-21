const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Static folder
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());

const PORT = 4000;

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});