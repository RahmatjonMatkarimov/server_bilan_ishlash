const express = require("express");
const cors = require("cors");
require("dotenv").config();

const PORT = process.env.PORT;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    massage: "ishlayabdi",
  });
});

app.listen(PORT, () => {
  console.log("ishlayabdi " + PORT);
});
