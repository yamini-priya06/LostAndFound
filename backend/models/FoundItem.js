const mongoose = require("mongoose");

const FoundItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  locationFound: {
    type: String,
  },
  dateFound: {
    type: Date,
    default: Date.now,
  },
  contactInfo: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  userEmail: {
    type: String,
    required: true, 
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("FoundItem", FoundItemSchema);