
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("search");
const resultsContainer = document.getElementById("search-results");

if (searchForm && searchInput && resultsContainer) {

    function performSearch() {

        const searchValue = searchInput.value.toLowerCase().trim();

        resultsContainer.innerHTML = "";

        if (!searchValue) {
            resultsContainer.style.display = "none";
            return;
        }

        const results = animeDatabase.filter(anime =>
            anime[0].toLowerCase().includes(searchValue)
        );

        resultsContainer.style.display = "block";

        if (results.length === 0) {
            resultsContainer.textContent = "No anime found!";
            return;
        }

        results.forEach(anime => {

            const result = document.createElement(anime[1] ? "a" : "div");

            result.className = "search-result";

            if (anime[1]) {
                result.href = anime[1];
            } else {
                result.style.cursor = "default";
            }

            result.textContent = anime[0];

            if (!anime[1]) {
                result.textContent += " (Coming Soon)";
            }

            resultsContainer.appendChild(result);
        });
    }

    searchInput.addEventListener("input", performSearch);

    searchForm.addEventListener("submit", function(e) {
        e.preventDefault();
        performSearch();
    });

}

