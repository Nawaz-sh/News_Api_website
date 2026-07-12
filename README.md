# 📰 News App

A simple, responsive news website built with **HTML, CSS, and vanilla JavaScript** that fetches live news articles using the [NewsAPI](https://newsapi.org/).

## 🔗 Live Demo
> Add your deployed link here (e.g. GitHub Pages / Netlify / Vercel)

## ✨ Features

- Fetches live news articles from NewsAPI (`/v2/everything` endpoint)
- Category-based navigation: **IPL**, **Finance**, **Politics**
- Search bar to look up news on any topic/keyword
- Click any article card to open the full article in a new tab
- Filters out articles with missing images or broken/homepage-only links, so every card leads to a real article
- Loading spinner while news is being fetched
- Clean, card-based responsive UI

## 🛠️ Built With

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks)
- [NewsAPI](https://newsapi.org/) for live news data

## 📂 Project Structure

```
News_Api_Proj/
├── index.html      # Page structure & markup
├── style.css        # Styling
├── script.js         # Fetching, rendering, and interactivity logic
└── logo.png          # Site logo
```

## 🚀 Getting Started

### Prerequisites
- A free API key from [newsapi.org](https://newsapi.org/register)

### Setup

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. Open `script.js` and replace the `API_KEY` value with your own NewsAPI key:
   ```js
   const API_KEY = "your_api_key_here";
   ```
3. Open `index.html` in your browser (or serve it with a Live Server extension).

## ⚠️ Known Limitations

- This is a **frontend-only** project — the NewsAPI key is called directly from the browser, so it's visible in the client-side code. For production use, this call should be proxied through a backend so the key isn't exposed.
- NewsAPI's free tier has request limits and is intended for development/testing, not production traffic.
- A small number of articles may still redirect to a publisher's homepage instead of the specific article — this happens when the publisher's own server redirects expired or paywalled articles, and can't be controlled from the frontend.

## 🔮 Possible Future Improvements

- Add a backend (Node.js/Express) to proxy NewsAPI requests and hide the API key
- Add user accounts and the ability to save/bookmark articles (would need a database)
- Add pagination / infinite scroll
- Add dark mode

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋 Author

Built by [Nawaz Shaikh] as a first project to learn API integration and DOM manipulation.
