const apiKey = process.env.CAT_API_KEY;
const res = await fetch("https://api.thecatapi.com/v1/images/search?limit=1", {
  headers: {
    "x-api-key": apiKey,
  },
});
const data = await res.json();
console.log(data);
