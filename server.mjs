const API_KEY = process.env.CAT_API_KEY;

import http from "node:http";

const PORT = 3000;

async function getCat() {
  const response = await fetch(
    "https://api.thecatapi.com/v1/images/search?limit=1&has_breeds=1",
    { headers: { "x-api-key": API_KEY } },
  );

  if (!response.ok) {
    throw new Error(`The Cat API a repondu ${response.status}`);
  }

  const [cat] = await response.json();
  return cat;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:1234");

  try {
    const cat = await getCat();
    const breed = cat.breeds?.[0];

    res.end(
      JSON.stringify({
        image: cat.url,
        name: breed?.name ?? "Inconnu",
        origin: breed?.origin ?? "Inconnue",
        temperament: breed?.temperament ?? "",
      }),
    );
  } catch (error) {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: error.message }));
  }
  return;

  res.statusCode = 404;
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`Serveur pret : http://localhost:${PORT}`);
});
