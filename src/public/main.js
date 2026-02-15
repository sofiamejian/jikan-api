let currentPage = 1;
const stateDiv = document.getElementById("state");
const listDiv = document.getElementById("anime-list");
const paginationDiv = document.getElementById("pagination");

function showLoading() {
  stateDiv.innerHTML = "<p>Loading...</p>";
}

function showError() {
  stateDiv.innerHTML = "<p>Error loading anime</p>";
}

function showEmpty() {
  stateDiv.innerHTML = "<p>No anime found</p>";
}

function renderAnimeList(animeList) {
  listDiv.innerHTML = "";
  animeList.forEach(anime => {
    const card = document.createElement("div");
    card.innerHTML = `
      <h3>${anime.title}</h3>
      <img src="${anime.images.jpg.image_url}" />
      <p>${anime.synopsis}</p>
      <a href="detail.html?id=${anime.mal_id}">See details</a>
    `;
    listDiv.appendChild(card);
  });
}

function renderPagination(pagination) {
  paginationDiv.innerHTML = "";

  const totalPages = pagination.last_visible_page;

  // Prev
  const prevBtn = document.createElement("button");
  prevBtn.textContent = "← Prev";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => changePage(currentPage - 1);
  paginationDiv.appendChild(prevBtn);

  // Page numbers (max 5 visible)
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.style.fontWeight = "bold";
    btn.onclick = () => changePage(i);
    paginationDiv.appendChild(btn);
  }

  // Next
  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next →";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => changePage(currentPage + 1);
  paginationDiv.appendChild(nextBtn);
}

function changePage(page) {
  currentPage = page;
  fetchAnime(page);
  window.scrollTo(0, 0);
}

async function fetchAnime(page = 1) {
  try {
    showLoading();
    const res = await fetch(`/api/anime?page=${page}`);
    const json = await res.json();

    const animeList = json.data;
    const pagination = json.pagination;

    if (animeList.length === 0) {
      showEmpty();
    } else {
      stateDiv.innerHTML = "";
      renderAnimeList(animeList);
      renderPagination(pagination);
    }
  } catch {
    showError();
  }
}

fetchAnime();
