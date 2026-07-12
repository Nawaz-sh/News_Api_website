const API_KEY = "36d026ec6fdc4c9b80d2db0efbcf9eca";
const url = "https://newsapi.org/v2/everything?q=";

const loaderWrapper = document.querySelector(".loader-wrapper");
const cardContainer = document.querySelector(".card-container");

window.addEventListener("load", () => fetchNews("India"));

const showLoader = () => {
  loaderWrapper.style.display = "flex";
};

const hideLoader = () => {
  loaderWrapper.style.display = "none";
};

async function fetchNews(query) {
  showLoader();
  cardContainer.style.display = "none";

  try {
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles);
  } catch (error) {
    console.log("Error fetching data", error);
  }

  hideLoader();
  cardContainer.style.display = "flex";
}

function isValidArticleUrl(url) {
  if (!url) return false;

  try {
    const parsed = new URL(url);
    // Reject links that are just the bare domain (e.g. "https://cnn.com" or "https://cnn.com/")
    // NewsAPI sometimes returns these for removed/unavailable articles, and opening
    // them just lands you on the publisher's homepage instead of an actual article.
    const path = parsed.pathname.replace(/\/+$/, ""); // strip trailing slash
    return path.length > 1;
  } catch (e) {
    return false;
  }
}

function bindData(articles) {
  const newsCardTemp = document.getElementById("template-news-card");
  cardContainer.innerHTML = "";

  articles.forEach((article) => {
    if (!article.urlToImage) return;
    if (!isValidArticleUrl(article.url)) return;

    const cardClone = newsCardTemp.content.cloneNode(true);
    fillData(cardClone, article);
    cardContainer.appendChild(cardClone);
  });
}

function fillData(cardClone, article) {
  const newsImg = cardClone.querySelector("#news-img");
  const newsTitle = cardClone.querySelector(".news-title");
  const newsSrc = cardClone.querySelector("#news-src");
  const newsDesc = cardClone.querySelector("#news-desc");

  newsImg.src = article.urlToImage;
  newsTitle.innerHTML = article.title;
  newsDesc.innerHTML = article.description;

  const date = new Date(article.publishedAt).toLocaleString("en-US", {
    timeZone: "Asia/Jakarta",
  });

  newsSrc.innerHTML = `${article.source.name} . ${date}`;

  cardClone.firstElementChild.addEventListener("click", () => {
    window.open(article.url, "_blank", "noopener,noreferrer");
  });
}

let currSelectedNav = null;

function onNavItemClick(id) {
  fetchNews(id);

  const navItem = document.getElementById(id);
  currSelectedNav?.classList.remove("active");

  currSelectedNav = navItem;
  currSelectedNav.classList.add("active");
}

// Search functionality
const searchButton = document.querySelector(".search-btn");
const searchInput = document.querySelector(".news-input");

searchButton.addEventListener("click", () => {
  const query = searchInput.value;
  if (!query) return;
  fetchNews(query);
  searchInput.value = "";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value;
    if (!query) return alert("Please Enter Something");
    fetchNews(query);
    searchInput.value = "";
  }
});