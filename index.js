// Simple version using fetch()
import { buildCarouselItems, renderInfo } from "./Carousel.js";

const breedSelect = document.getElementById("breedSelect");
const infoDump = document.getElementById("infoDump");
const progressBar = document.getElementById("progressBar");
const getFavouritesBtn = document.getElementById("getFavouritesBtn");

// put your API key here
const API_KEY = "live_BrwKIi6OV76y57BiHgR34QClYkTtrAiAk708hfNPpQ9UlZBuL5nmNUN7iUzIdPMC";
const BASE = "https://api.thecatapi.com/v1";

function setProgress(pct) {
  progressBar.style.width = `${pct}%`;
}

async function initialLoad() {
  try {
    // reset bar
    setProgress(10);
    const res = await fetch(`${BASE}/breeds`, {
      headers: { "x-api-key": API_KEY }
    });
    const breeds = await res.json();
    setProgress(30);
    breedSelect.innerHTML = "";
    breeds.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.name;
      breedSelect.appendChild(opt);
    });
    // load first breed images
    if (breeds.length) {
      await loadBreedImages(breeds[0].id);
      breedSelect.value = breeds[0].id;
    }
    setProgress(100);
  } catch (e) {
    console.error(e);
    setProgress(0);
  }
}

async function loadBreedImages(breedId) {
  try {
    setProgress(0);
    infoDump.innerHTML = "";
    // ask for multiple images
    const url = `${BASE}/images/search?breed_ids=${breedId}&limit=8`;
    const res = await fetch(url, { headers: { "x-api-key": API_KEY } });
    const data = await res.json();
    // data is array of images; each might include breeds array
    buildCarouselItems(data);
    const mainBreed = data[0]?.breeds?.[0];
    renderInfo(mainBreed);
    setProgress(100);
  } catch (e) {
    console.error(e);
    setProgress(0);
  }
}

breedSelect.addEventListener("change", (e) => {
  const id = e.target.value;
  loadBreedImages(id);
});

getFavouritesBtn.addEventListener("click", () => {
  alert("Favourites view is available in Axios version");
});

initialLoad();


