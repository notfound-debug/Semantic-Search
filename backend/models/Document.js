const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// This is the "blueprint" for our documents
const documentSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  // We will add the vector embedding field here later
  // contentVector: [Number] 
}, {
  timestamps: true // Automatically adds 'createdAt' and 'updatedAt' fields
});

// This creates the "model" from the blueprint, which we can use
const Document = mongoose.model('Document', documentSchema);

module.exports = Document;