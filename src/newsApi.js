import { getBackground } from "./pageBackground";

const ApiBase = import.meta.env.PROD ? "" : "http://localhost:8080";

// Global Varrible
const navWeatherButton = document.querySelector("#nav-weather-button");

// Getting the value;
const receivedCountryName = localStorage.getItem("inputCountry");
const receivedCountryTime = localStorage.getItem("countryTime");

// Page Transition and Routing
navWeatherButton.addEventListener("click", function () {
  const transitionPage = document.querySelector(".transition-swipe");
  transitionPage.classList.remove("nonactive");
  transitionPage.classList.add("active");

  transitionPage.addEventListener("animationend", function () {
    window.location.href = `/index.html`;
  });
});

// In order to have exact background with index.html
getBackground(receivedCountryTime);

// Check if there is user value
if (!receivedCountryName) {
  document.querySelector(".news-container").innerHTML =
    "<p>Search for a city on the weather page first.</p>";
} else {
  getNewsApi(receivedCountryName.toLowerCase());
}

// Get data from the API for news.
async function getNewsApi(countryName) {
  try {
    const newsResponse = await fetch(
      `${ApiBase}/api/news?countryName=${encodeURIComponent(countryName)}`,
    );
    const newsData = await newsResponse.json();

    if (!newsResponse.ok) {
      console.error("News API error:", newsData);
    }
    displayNews(newsData);
  } catch (error) {
    console.error(error);
    displayNews(null);
  }
}

// Render all the new available
function displayNews(news) {
  const newsShow = document.querySelector(".news-container");

  if (!news || !Array.isArray(news.results) || news.results.length === 0) {
    newsShow.innerHTML = `<p>There is no news currently</p>`;
    return;
  }

  newsShow.innerHTML = news.results
    .slice(0, 10)
    .map(
      (item) => /*html*/ `
      <div class="self-news-container">
        <div class="news-image">
          <img src="${item.image_url}" onerror='this.src="/DummyImage.jpg"' />
        </div>

        <div class="news-details">
          <div class="news-source">
            <img src="${item.source_icon}" onerror='this.src="/DummyImage.jpg"' />
            <p>•</p>
            <p>${item.source_name ?? "There is no source name"}</p>
          </div>

          <div class="news-title">
            <a href="${item.link}">${item.title ?? "There is no title"}</a>
          </div>

          <div class="news-description">
            <p>${item.description ?? "There is no description"}</p>
          </div>

          <div class="news-publishAt">
            <p>${item.creator ?? "There is no creator"}</p>
            <p>•</p>
            <p>${item.pubDate ?? "There is no date"}</p>
          </div>
        </div>
      </div>`,
    )
    .join("");
}
