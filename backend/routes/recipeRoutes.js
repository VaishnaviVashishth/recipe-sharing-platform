const express = require("express");
const Recipe = require("../models/Recipe");
const router = express.Router();

// GET all recipes
router.get("/", async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});

// POST new recipe
router.post("/", async (req, res) => {
  try {
    const { title, ingredients, steps, image } = req.body;

    const newRecipe = new Recipe({
      title,
      ingredients,
      steps,
      image
    });

    await newRecipe.save();
    res.status(201).json(newRecipe);
  } catch (err) {
    res.status(500).json({ error: "Failed to save recipe" });
  }
});

// DELETE recipe (Admin)
router.delete("/:id", async (req, res) => {
  await Recipe.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
