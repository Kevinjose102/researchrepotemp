const mongoose = require('mongoose');

const PaperSchema = new mongoose.Schema({
  title: { type: String, required: true },
  authors: { type: [String], required: true },
  abstract: { type: String },
  link: { type: String, required: true },
  tags: { type: [String] } // keywords for searching
});

module.exports = mongoose.model('Paper', PaperSchema);
