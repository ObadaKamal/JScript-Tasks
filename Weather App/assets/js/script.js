  async function newsApp() {
      // Fetch the recipes once
      const response = await fetch("https://forkify-api.herokuapp.com/api/search?q=pizza");
      const data = await response.json();
      const recipes = data.recipes;

      const form = document.querySelector(".Pizza");
      const searchInput = document.querySelector(".search-input");
      const recipesContainer = document.querySelector(".recipes");

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const searchValue = searchInput.value.trim().toLowerCase();
        if (!searchValue) return alert("Please enter a title or publisher name!");

        
        const filtered = recipes.filter(
          (recipe) =>
            recipe.title.toLowerCase().includes(searchValue) ||
            recipe.publisher.toLowerCase().includes(searchValue)
        );

        
        if (filtered.length === 0) {
          recipesContainer.innerHTML = "<p>No matching recipes found.</p>";
          return;
        }

        const resultHTML = filtered
          .map(
            (ele) => `
            <div class="recipe">
              <h2>${ele.title}</h2>
              <p><strong>Publisher:</strong> ${ele.publisher}</p>
              <img src="${ele.image_url}" alt="${ele.title}" />
              <a href="${ele.source_url}" target="_blank">View Recipe</a>
            </div>
          `
          )
          .join("");

        recipesContainer.innerHTML = resultHTML;
      });
    }

    newsApp();