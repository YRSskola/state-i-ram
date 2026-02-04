const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// ===== STATE I RAM =====
let items = [];
let nextId = 1;

// ===== GET: hämta alla objekt =====
app.get("/api/items", (req, res) => {
  res.json(items);
});

// ===== POST: skapa nytt objekt =====
app.post("/api/items", (req, res) => {
  console.log("POST körs, body:", req.body);

  const { text } = req.body;

  if (!text || text.length < 3) {
    return res.status(400).json({ error: "Text måste vara minst 3 tecken" });
  }

  const newItem = {
    id: nextId++,
    text: text,
    done: false
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// ===== PUT: uppdatera objekt =====
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: "Objekt hittades inte" });
  }

  item.done = !item.done;
  res.json(item);
});

// ===== DELETE: ta bort objekt =====
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  items = items.filter(i => i.id !== id);
  res.json({ success: true });
});

// ===== STARTA SERVERN =====
app.listen(PORT, () => {
  console.log(`Server kör på http://localhost:${PORT}`);
});
