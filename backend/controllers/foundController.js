const FoundItem = require('../models/FoundItem');

exports.createFound = async (req, res) => {
  try {
    if (!req.user || !req.user.email) {
      return res.status(401).json({ error: "Unauthorized: User info missing" });
    }

    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const item = new FoundItem({
      ...req.body,
      userEmail: req.user.email,
      userId: req.user._id,
    });

    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error adding found item:", err);
    res.status(500).json({ error: "Unknown error occurred while adding found item" });
  }
};

exports.getAllFound = async (req, res) => {
  try {
    const items = await FoundItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Error fetching found items:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getFoundById = async (req, res) => {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Found item not found" });
    res.json(item);
  } catch (err) {
    console.error("Error fetching found item by ID:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateFound = async (req, res) => {
  try {
    const updated = await FoundItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Found item not found" });
    res.json(updated);
  } catch (err) {
    console.error("Error updating found item:", err);
    res.status(400).json({ error: err.message });
  }
};

exports.deleteFound = async (req, res) => {
  try {
    const deleted = await FoundItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Found item not found" });
    res.json({ message: "Found item deleted successfully" });
  } catch (err) {
    console.error("Error deleting found item:", err);
    res.status(500).json({ error: err.message });
  }
};