
const movies = [
  {
    id:1, title:"Interstellar", genre:"Sci-Fi",
    year:2024, rating:"9.0",
    image:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description:"A team of explorers travels beyond this galaxy to discover a new home for humanity.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:2, title:"The Dark Knight", genre:"Action",
    year:2023, rating:"9.2",
    image:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:"Batman faces his greatest challenge when Gotham encounters a dangerous new enemy.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:3, title:"Dune", genre:"Sci-Fi",
    year:2024, rating:"8.8",
    image:"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description:"A young man travels to a dangerous desert planet that holds the key to his destiny.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:4, title:"Joker", genre:"Drama",
    year:2024, rating:"8.5",
    image:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description:"An aspiring comedian struggles with society and his own identity.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:5, title:"Avengers", genre:"Action",
    year:2023, rating:"8.9",
    image:"https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    description:"Earth's mightiest heroes unite to defend the planet.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:6, title:"The Batman", genre:"Thriller",
    year:2024, rating:"8.7",
    image:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description:"Batman investigates corruption and a mysterious criminal in Gotham.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:7, title:"Inception", genre:"Sci-Fi",
    year:2023, rating:"9.1",
    image:"https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description:"A skilled thief enters people's dreams to steal secrets.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:8, title:"The Matrix", genre:"Action",
    year:2023, rating:"8.9",
    image:"https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description:"A hacker discovers the shocking truth about reality.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:9, title:"La La Land", genre:"Drama",
    year:2024, rating:"8.2",
    image:"https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    description:"Two artists pursue their dreams while falling in love.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id:10, title:"Free Guy", genre:"Comedy",
    year:2024, rating:"7.8",
    image:"https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg",
    description:"An ordinary bank teller discovers he is a character inside a video game.",
    video:"https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

let myList = JSON.parse(localStorage.getItem("vybeList") || "[]");
let currentMovie = null;
let currentGenre = "All";

function createCard(movie) {
  return `
    <div class="movie-card" onclick="showMovie(${movie.id})">
      <img src="${movie.image}" alt="${movie.title}"
           loading="lazy" onerror="this.style.opacity='.3'">
      <span class="rating">⭐ ${movie.rating}</span>
      <h3>${movie.title}</h3>
      <p>${movie.year} · ${movie.genre}</p>
    </div>
  `;
}

function renderMovies() {
  const filtered = movies.filter(movie =>
    currentGenre === "All" || movie.genre === currentGenre
  );

  const trending = document.getElementById("trendingMovies");
  const popular = document.getElementById("popularMovies");
  const recommended = document.getElementById("recommendedMovies");
  const list = document.getElementById("myListMovies");

  trending.innerHTML = filtered.slice(0,5).map(createCard).join("");
  popular.innerHTML = filtered.slice(5).map(createCard).join("");
  recommended.innerHTML = [...filtered].reverse().slice(0,5).map(createCard).join("");

  const saved = movies.filter(m => myList.includes(m.id));
  list.innerHTML = saved.length
    ? saved.map(createCard).join("")
    : "<p>No movies added yet. Explore movies to build your list!</p>";
}

function filterGenre(genre, button) {
  currentGenre = genre;
  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));
  button.classList.add("active");
  renderMovies();
}

function showMovie(id) {
  currentMovie = movies.find(m => m.id === id);
  if (!currentMovie) return;

  document.getElementById("modalImage").src = currentMovie.image;
  document.getElementById("modalTitle").textContent = currentMovie.title;
  document.getElementById("modalMeta").textContent =
    `${currentMovie.year} · ${currentMovie.genre} · ⭐ ${currentMovie.rating}`;
  document.getElementById("modalDescription").textContent =
    currentMovie.description;

  document.getElementById("modalList").textContent =
    myList.includes(id) ? "✓ Added to My List" : "+ My List";

  document.getElementById("modalPlay").onclick = () => playMovie(id);
  document.getElementById("modalList").onclick = () => toggleList(id);

  document.getElementById("movieModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("movieModal").style.display = "none";
}

function toggleList(id) {
  myList = myList.includes(id)
    ? myList.filter(item => item !== id)
    : [...myList,id];

  localStorage.setItem("vybeList",JSON.stringify(myList));
  renderMovies();

  if (currentMovie) {
    document.getElementById("modalList").textContent =
      myList.includes(id) ? "✓ Added to My List" : "+ My List";
  }
}

function playMovie(id) {
  const movie = movies.find(m => m.id === id);
  if (!movie) return;

  closeModal();

  const player = document.getElementById("player");
  const video = document.getElementById("videoPlayer");

  video.src = movie.video;
  player.style.display = "flex";
  video.play().catch(() => {});
}

function playFeatured() {
  playMovie(1);
}

function showFeatured() {
  showMovie(1);
}

function closePlayer() {
  const video = document.getElementById("videoPlayer");
  video.pause();
  video.removeAttribute("src");
  video.load();
  document.getElementById("player").style.display = "none";
}

document.getElementById("search").addEventListener("input", function() {
  const query = this.value.toLowerCase();

  document.querySelectorAll(".movie-section").forEach(section => {
    const cards = section.querySelectorAll(".movie-card");

    cards.forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(query) ? "" : "none";
    });
  });
});

document.getElementById("movieModal").addEventListener("click", e => {
  if (e.target.id === "movieModal") closeModal();
});

renderMovies();
