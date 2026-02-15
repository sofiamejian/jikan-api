const express = require("express");

const app = express();
const PORT = 3000;
const JIKAN_URL = "https://api.jikan.moe/v4/anime";

app.use(express.static("src/public"));

// API route - get all anime
app.get("/api/anime", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const response = await fetch(`${JIKAN_URL}?page=${page}`);
    const data = await response.json();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Error fetching anime list" });
  }
});

// API route - get anime by id
app.get("/api/anime/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await fetch(`${JIKAN_URL}/${id}`);
    const data = await response.json();
    res.json(data.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching anime detail" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
