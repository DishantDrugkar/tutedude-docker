const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const PORT = 3000;

// Docker environment variable for backend URL
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5002";

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Frontend form page
app.get("/", (req, res) => {
  res.send(`
    <form id="myForm">
      <label for="name">Enter your name:</label>
      <input type="text" id="name" name="name" required />
      <button type="submit">Submit</button>
    </form>

    <script>
      document.getElementById("myForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value;

        try {
          const response = await fetch("/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
          });

          const data = await response.text();
          document.body.innerHTML = data;
        } catch (err) {
          document.body.innerHTML = "<h2>Error connecting to backend!</h2>";
        }
      });
    </script>
  `);
});

// Handle form submission and call Flask backend
app.post("/submit", async (req, res) => {
  const { name } = req.body;
  try {
    const response = await axios.post(`${BACKEND_URL}/process`, { name });
    res.send(`<h2>${response.data.message}</h2>`);
  } catch (error) {
    console.error(error.message);
    res.send("<h2>Error connecting to backend!</h2>");
  }
});

app.listen(PORT, () => {
  console.log(`Frontend running at http://localhost:${PORT}`);
});