// small helper to build image cards
export function buildCarouselItems(images) {
  const carousel = document.getElementById("carousel");
  carousel.innerHTML = "";
  const frag = document.createDocumentFragment();
  images.forEach((img) => {
    const card = document.createElement("div");
    card.className = "card";

    const image = document.createElement("img");
    image.src = img.url;
    image.alt = img.breeds?.[0]?.name || "Cat";

    const heart = document.createElement("button");
    heart.className = "heart";
    heart.innerText = "❤";
    heart.dataset.imageId = img.id;
    heart.title = "Toggle favourite";

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = img.breeds?.[0]?.name || "Unknown";

    card.appendChild(image);
    card.appendChild(heart);
    card.appendChild(meta);
    frag.appendChild(card);
  });
  carousel.appendChild(frag);
}

export function renderInfo(breed) {
  const infoDump = document.getElementById("infoDump");
  infoDump.innerHTML = "";
  if (!breed) return;
  const title = document.createElement("h2");
  title.textContent = breed.name;
  const desc = document.createElement("p");
  desc.textContent = breed.description || "No description.";
  const extra = document.createElement("div");
  extra.innerHTML = `
    <div class="pill">Origin: ${breed.origin || "?"}</div>
    <div class="pill">Life Span: ${breed.life_span || "?"}</div>
    <div class="pill">Temperament: ${breed.temperament || "?"}</div>
  `;
  infoDump.appendChild(title);
  infoDump.appendChild(desc);
  infoDump.appendChild(extra);
}


