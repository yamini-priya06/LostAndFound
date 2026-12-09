const express = require("express");
const router = express.Router();
const lostCtrl = require("../controllers/lostController");
const auth = require("../middleware/auth");

router.post("/", auth, lostCtrl.createLost);
router.get("/", auth, lostCtrl.getAllLost);
router.put("/:id", auth, lostCtrl.updateLost);
router.delete("/:id", auth, lostCtrl.deleteLost);

module.exports = router;