
const animeList = document.getElementById("anime-list");

let currentPage = 1;
const animePerPage = 10;
const maxAnime = 1000;
const maxPages = maxAnime / animePerPage;

// Create View More button
const viewMoreButton = document.createElement("button");
viewMoreButton.textContent = "View More";
viewMoreButton.className = "view-more-btn";

animeList.insertAdjacentElement("afterend", viewMoreButton);

async function loadAnime() {
    viewMoreButton.disabled = true;
    viewMoreButton.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://api.tenrai.org/v1/top/anime?limit=${animePerPage}&page=${currentPage}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch anime");
        }

        const result = await response.json();
        console.log("Anime API Data:", result);
        const animeData = result.data || [];

        if (animeData.length === 0) {
            viewMoreButton.style.display = "none";
            return;
        }

        animeData.forEach(anime => {
            const card = document.createElement("div");
            card.className = "anime-card";

            card.innerHTML = `
                <img
                    src="${anime.images?.jpg?.large_image_url || ""}"
                    alt="${anime.title}"
                >

                <div class="anime-info">
                    <h2>${anime.title_english || anime.title}</h2>

                    <p>Rating: ${anime.score || "Not rated"}</p>

                    <p>Episodes: ${anime.episodes || "Unknown"}</p>
                </div>
            `;

            animeList.appendChild(card);
        });

        currentPage++;

        if (currentPage > maxPages || animeData.length < animePerPage) {
            viewMoreButton.style.display = "none";
        } else {
            viewMoreButton.disabled = false;
            viewMoreButton.textContent = "View More";
        }

        console.log("Total anime displayed:",
            animeList.querySelectorAll(".anime-card").length);

    } catch (error) {
        console.error("Anime loading error:", error);

        viewMoreButton.disabled = false;
        viewMoreButton.textContent = "Try Again";
    }
}

// Load first 10 anime
loadAnime();
