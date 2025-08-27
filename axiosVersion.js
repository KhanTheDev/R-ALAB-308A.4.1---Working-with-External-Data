// Axios version with defaults, interceptors, progress, favourites
import { buildCarouselItems, renderInfo } from "./Carousel.js";

const API_KEY = "live_BrwKIi6OV76y57BiHgR34QClYkTtrAiAk708hfNPpQ9UlZBuL5nmNUN7iUzIdPMC";

const breedSelect = document.getElementById("breedSelect");
const infoDump = document.getElementById("infoDump");
const progressBar = document.getElementById("progressBar");
const getFavouritesBtn = document.getElementById("getFavouritesBtn");

const client = axios.create({
  baseURL: "https://api.thecatapi.com/v1",
  headers: { "x-api-key": API_KEY }
});

function updateProgress(evt) {
  console.log("ProgressEvent", evt);
  if (evt.lengthComputable && evt.total > 0) {
    const pct = Math.round((evt.loaded / evt.total) * 100);
    progressBar.style.width = pct + "%";
  } else {
    // fallback small tick
    progressBar.style.width = "80%";
  }
}

client.interceptors.request.use((config) => {
  console.log("Request started:", config.url);
  document.body.style.cursor = "progress";
  progressBar.style.width = "0%";
  config.metadata = { start: Date.now() };
  return config;
});

client.interceptors.response.use((res) => {
  const ms = Date.now() - (res.config.metadata?.start || Date.now());
  console.log("Response time:", ms, "ms for", res.config.url);
  document.body.style.cursor = "default";
  progressBar.style.width = "100%";
  return res;
}, (err) => {
  document.body.style.cursor = "default";
  progressBar.style.width = "0%";
  return Promise.reject(err);
});

async function initialLoadAxios() {
  try {
    const { data: breeds } = await client.get("/breeds");
    const select = breedSelect;
    select.innerHTML = "";
    breeds.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.name;
      select.appendChild(opt);
    });
    if (breeds.length) {
      await loadBreedAxios(breeds[0].id);
      select.value = breeds[0].id;
    }
  } catch (e) {
    console.error(e);
  }
}

async function loadBreedAxios(breedId) {
  try {
    infoDump.innerHTML = "";
    const { data } = await client.get("/images/search", {
      params: { breed_ids: breedId, limit: 8 },
      onDownloadProgress: updateProgress
    });
    buildCarouselItems(data);
    renderInfo(data[0]?.breeds?.[0]);
    bindHearts();
  } catch (e) {
    console.error(e);
  }
}

function bindHearts() {
  document.querySelectorAll(".heart").forEach((btn) => {
    btn.onclick = () => favourite(btn.dataset.imageId);
  });
}

async function favourite(imageId) {
  try {
    // toggle: check if already favourited
    const { data: favs } = await client.get("/favourites");
    const found = favs.find((f) => f.image_id === imageId);
    if (found) {
      await client.delete(`/favourites/${found.id}`);
      console.log("Removed favourite", found.id);
      return;
    }
    await client.post("/favourites", { image_id: imageId });
    console.log("Added favourite", imageId);
  } catch (e) {
    console.error(e);
  }
}

async function getFavourites() {
  try {
    const { data } = await client.get("/favourites");
    const images = data.map((f) => ({ id: f.image_id, url: f.image?.url || f.url, breeds: [] }));
    buildCarouselItems(images);
    renderInfo(null);
    bindHearts();
  } catch (e) {
    console.error(e);
  }
}

breedSelect.addEventListener("change", (e) => loadBreedAxios(e.target.value));
getFavouritesBtn.addEventListener("click", getFavourites);

// comment out one of the initializers if you only want one version
initialLoadAxios();

export { favourite };


