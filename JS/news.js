const NEWS_URL = "https://api.spaceflightnewsapi.net/v4/articles/?limit=6";
const FALLBACK_IMG = "Images/nebula.jpg";
const newsContainer = document.getElementById("news-container");

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderNews(articles) {
  if (!articles || articles.length === 0) {
    newsContainer.innerHTML =
      '<p class="news-loading">No news available right now.</p>';
    return;
  }

  newsContainer.innerHTML = articles
    .slice(0, 3)
    .map(
      (item) => `
      <article class="news-card">
        <img src="${item.image_url}" alt="" onerror="this.src='${FALLBACK_IMG}'" />
        <div class="news-content">
          <h5>${escapeHTML(item.news_site)}</h5>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.summary)}</p>
          <small>${formatDate(item.published_at)}</small>
          
        </div>
      </article>`,
    )
    .join("");
}

async function loadNews() {
  newsContainer.innerHTML = '<p class="news-loading">Loading latest news…</p>';
  try {
    const res = await fetch(NEWS_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    renderNews(data.results);
  } catch (err) {
    console.error("News error:", err);
    newsContainer.innerHTML =
      '<p class="news-loading">Could not load news. <a href="#" id="news-retry">Try again</a></p>';
    document.getElementById("news-retry").addEventListener("click", (e) => {
      e.preventDefault();
      loadNews();
    });
  }
}

loadNews();
