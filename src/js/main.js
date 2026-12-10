const button = document.querySelector("#cat-button");
const statusLine = document.querySelector("#cat-status");
const card = document.querySelector("#cat-card");
const image = document.querySelector("#cat-image");
const nameEl = document.querySelector("#cat-name");
const originEl = document.querySelector("#cat-origin");
const temperamentEl = document.querySelector("#cat-temperament");

async function loadCat() {
  button.disabled = true;
  statusLine.textContent = "Chargement...";
  card.hidden = true;

  try {
    const response = await fetch("http://localhost:3000/cat");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erreur serveur");
    }

    image.src = data.image;
    image.alt = `Photo d'un chat de race ${data.name}`;
    nameEl.textContent = data.name;
    originEl.textContent = data.origin;
    temperamentEl.textContent = data.temperament;

    statusLine.textContent = "";
    card.hidden = false;
  } catch (error) {
    statusLine.textContent = `Erreur : ${error.message}`;
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", loadCat);
loadCat();
