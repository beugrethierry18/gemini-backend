import express from "express";

const app = express();
const PORT = 3000;
// Permet a Express de lire le JSON envoye dans les requetes POST
app.use(express.json());

// Base de donnees simulee en memoire
let users = [
  { id: 1, name: "Alice", role: "Developer" },
  { id: 2, name: "Bob", role: "Designer" },
];

// 1. Route GET : Récupérer tous les utilisateurs
app.get("/users", (req, res) => {
  res.json(users);
});

// 2. Route GET dynamique : Récupérer UN utilisateur par son ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });
  res.json(user);
});

// 3. Route GET : Compter les utilisateurs (requis pour le projet final !)
app.get("/user-count", (req, res) => {
  res.json({ count: users.length });
});

// 4. Route DELETE : Supprimer un utilisateur
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter((u) => u.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
