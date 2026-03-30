const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

// GET favourites
router.get("/", auth, (req, res) => {
  db.all(
    "SELECT property_id FROM favourites WHERE user_id = ?",
    [req.user.id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }

      res.json(rows);
    }
  );
});

// ADD favourite
router.post("/", auth, (req, res) => {
  const { property_id } = req.body;

  if (!property_id) {
    return res.status(400).json({ error: "Property ID required" });
  }
 db.get(
    "SELECT * FROM favourites WHERE user_id=? AND property_id=?",
    [req.user.id, property_id],
    (err, row) => {
      if (row) {
        return res.json({ message: "Already in favourites" });
      }

      db.run(
        "INSERT INTO favourites (user_id, property_id) VALUES (?, ?)",
        [req.user.id, property_id],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Failed to add favourite" });
          }

          res.json({ message: "Added to favourites" });
        }
      );
    }
  );
});

// REMOVE favourite
router.delete("/:id", auth, (req, res) => {
  db.run(
    "DELETE FROM favourites WHERE user_id = ? AND property_id = ?",
    [req.user.id, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Failed to remove favourite" });
      }

      res.json({ message: "Removed from favourites" });
    }
  );
});

module.exports = router;