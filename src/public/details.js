const stateDiv = document.getElementById("state");
const detailDiv = document.getElementById("anime-detail");

const params = new URLSearchParams(window.location.search);
const animeId = params.get("id");

function showLoading() {
  stateDiv.innerHTML = "<p>Loading...</p>";
}

function showError() {
  stateDiv.innerHTML = "<p>Error loading anime</p>";
}

function showEmpty() {
  stateDiv.innerHTML = "<p>No anime found</p>";
}

function renderAnime(anime) {
  stateDiv.innerHTML = "";
  detailDiv.innerHTML = `
    <h1>${anime.title}</h1>
    <img src="${anime.images.jpg.large_image_url}" width="250"/>
    <p>${anime.synopsis}</p>
    <p><strong>Start:</strong> ${anime.aired.from}</p>
    <p><strong>End:</strong> ${anime.aired.to}</p>
  `;
}

async function fetchAnimeDetail() {
  try {
    showLoading();
    const res = await fetch(`/api/anime/${animeId}`);
    const anime = await res.json();

    if (!anime) showEmpty();
    else renderAnime(anime);

  } catch {
    showError();
  }
}

fetchAnimeDetail();
