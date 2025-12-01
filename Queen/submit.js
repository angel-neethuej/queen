const express = require("express");
const axios = require("axios");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors()); // Allow all origins
app.use(bodyParser.json());

app.post("/submit", async (req, res) => {
  const url =
    "https://api.challenge.hennge.com/challenges/frontend-password-validation/001";
  const email = "your-email@example.com";
  const password = "HENNGECHALLENGE";

  try {
    const response = await axios.post(url, req.body, {
      headers: { "Content-Type": "application/json" },
      auth: { username: email, password: password },
    });

    res.json(response.data);
  } catch (error) {
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { error: "Request failed" });
  }
});

app.listen(3001, () => console.log("Proxy server running on port 3001"));
