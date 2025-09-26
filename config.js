// config.js
const API_KEY = da788856d6884796b899fa62e6cd0886;  // 🔑 Replace with your Spoonacular API key

// Search recipes by keyword
async function searchRecipes(query) {
    const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(query)}&number=3&apiKey=${API_KEY}`
    );
    return response.json();
}

// Get full recipe details (ingredients + steps)
async function getRecipeDetails(id) {
    const response = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=false&apiKey=${API_KEY}`
    );
    return response.json();
}
