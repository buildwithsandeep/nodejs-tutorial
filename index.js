const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Node.js server successfully chal raha hai 🚀");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
