const express = require("express");
const router = express.Router();
const foundCtrl = require("../controllers/foundController");
const auth = require("../middleware/auth");

router.post("/", auth, foundCtrl.createFound);
router.get("/", auth, foundCtrl.getAllFound);
router.put("/:id", auth, foundCtrl.updateFound);
router.delete("/:id", auth, foundCtrl.deleteFound);

module.exports = router;