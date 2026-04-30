const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true 
  },
  image: { 
    type: String, 
    default: null 
  }   // stores base64 image string or URL
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);