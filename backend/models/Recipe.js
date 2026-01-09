const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  title: String,
  ingredients: String,
  steps: String,
  image: String
});

module.exports = mongoose.model("Recipe", recipeSchema);
