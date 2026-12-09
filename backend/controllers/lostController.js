const fs = require("fs");
const path = require("path");
const LostItem = require("../models/LostItem");

exports.createLost = async (req, res) => {
  try {
    const item = new LostItem({
      itemName: req.body.itemName,
      description: req.body.description,
      location: req.body.location,
      contactInfo: req.body.contactInfo,
      userEmail: req.user.email,
      userId: req.user._id,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding lost item" });
  }
};

exports.getAllLost = async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching lost items" });
  }
};

exports.updateLost = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Lost item not found" });

    if (req.file && item.image) {
      const oldImage = path.join(__dirname, "..", item.image);
      fs.unlink(oldImage, err => err && console.error(err));
      item.image = `/uploads/${req.file.filename}`;
    }

    item.itemName = req.body.itemName || item.itemName;
    item.description = req.body.description || item.description;
    item.location = req.body.location || item.location;
    item.contactInfo = req.body.contactInfo || item.contactInfo;

    await item.save();
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating lost item" });
  }
};

exports.deleteLost = async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Lost item not found" });

    if (item.image) {
      const imagePath = path.join(__dirname, "..", item.image);
      fs.unlink(imagePath, err => err && console.error(err));
    }

    await item.deleteOne();
    res.json({ message: "Lost item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting lost item" });
  }
};