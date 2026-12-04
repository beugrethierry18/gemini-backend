import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

// base donnee
let products = [
  { id: 1, name: "orange", price: 35 },
  { id: 2, name: "banane", price: 20 },
  { id: 3, name: "mangue", price: 45 },
];

// route Get:
app.get("/products", (req, res) => {
  res.json(products);
});

// route get dynamique:
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product introuvable" });
  res.json(product);
});

// Route principale qui sert une page HTML dynamique
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <title>Mon Epicerie Backend</title>
      <style>
        body { font-family: Arial, sans-serif; background: #f4f4f9; color: #333; padding: 2rem; }
        h1 { color: #2563eb; }
        ul { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); max-width: 400px; list-style: none; }
        li { padding: 0.5rem 0; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; }
      </style>
    </head>
    <body>
      <h1>Bienvenue sur mon Épicerie API</h1>
      <p>Voici la liste de nos produits récupérée en direct :</p>
      <ul id="product-list">
        <li>Chargement en cours...</li>
      </ul>

      <script>
        // Le navigateur appelle notre propre API /products
        fetch('/products')
          .then(res => res.json())
          .then(products => {
            const ul = document.getElementById('product-list');
            ul.innerHTML = ''; // On vide le message de chargement
            
            products.forEach(p => {
              const li = document.createElement('li');
              li.innerHTML = '<span>' + p.name + '</span> <strong>' + p.price + ' €</strong>';
              ul.appendChild(li);
            });
          })
          .catch(err => console.error('Erreur :', err));
      </script>
    </body>
    </html>
  `);
});

// route Post
app.post("/products", (req, res) => {
  const { name, price } = req.body;
  const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
  const newProduct = { id: newId, name, price };
  products.push(newProduct);

  res.status(201).json(newProduct);
});
// route Delete
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.status(204).send();
});
app.listen(PORT, () => {
  console.log(`Serveur demarre sur le port ${PORT}`);
});
