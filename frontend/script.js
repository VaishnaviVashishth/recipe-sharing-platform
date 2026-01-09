const recipesContainer = document.getElementById("recipesContainer");

// Load recipes
async function loadRecipes() {
  try {
    const res = await fetch("http://localhost:5000/api/recipes");
    const data = await res.json();

    recipesContainer.innerHTML = "";

    data.forEach(r => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      card.innerHTML = `
        <h3>${r.title}</h3>
        <p><b>Ingredients:</b> ${r.ingredients}</p>
        <p><b>Steps:</b> ${r.steps}</p>
      `;

      recipesContainer.appendChild(card);
    });
  } catch (err) {
    console.log("Failed to load recipes");
  }
}

// Add recipe
async function addRecipe() {
  const title = document.getElementById("title").value;
  const ingredients = document.getElementById("ingredients").value;
  const steps = document.getElementById("steps").value;

  if (!title || !ingredients || !steps) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, ingredients, steps, image: "" })
    });

    if (!res.ok) throw new Error();

    alert("Recipe added!");

    document.getElementById("title").value = "";
    document.getElementById("ingredients").value = "";
    document.getElementById("steps").value = "";

    loadRecipes();
  } catch (err) {
    alert("Failed to submit recipe");
  }
}

loadRecipes();
