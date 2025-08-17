const express = require("express");
const User = require("../Schema/userSchema");
const { requireSignIn } = require("../controllers/authorization");
const router = express.Router();

// Add book to user's personal library
router.post("/add", requireSignIn, async (req, res) => {
  try {
    const userId = req.user._id;
    const { title, author, status, rating, review, progress } = req.body;
    
    const newBook = {
      title,
      author,
      status,
      rating: rating || 0,
      review: review || "",
      progress: progress || 0,
      dateAdded: new Date()
    };

    const user = await User.findById(userId);
    if (!user.personalBooks) {
      user.personalBooks = [];
    }
    
    user.personalBooks.push(newBook);
    await user.save();
    
    res.json({ success: true, message: "Book added to your library!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error adding book" });
  }
});

module.exports = router;