const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Marvel backend is running ✅" });
});

app.get("/characters", async (req, res) => {
  try {
    const name = req.query.name || "";
    const page = req.query.page || 1;

    const response = await axios.get(
      "https://lereacteur-marvel-api.herokuapp.com/characters",
      {
        params: {
          apiKey: process.env.MARVEL_API_KEY,
          name: name,
          page: page,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get("/comics", async (req, res) => {
  try {
    const title = req.query.title || "";
    const page = req.query.page || 1;

    const response = await axios.get(
      "https://lereacteur-marvel-api.herokuapp.com/comics",
      {
        params: {
          apiKey: process.env.MARVEL_API_KEY,
          title: title,
          page: page,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get("/comics/:characterId", async (req, res) => {
  try {
    const { characterId } = req.params;

    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics/${characterId}`,
      {
        params: {
          apiKey: process.env.MARVEL_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
