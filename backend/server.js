// 1. Import dependencies
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // <-- NEW
require('dotenv').config(); // <-- NEW (Loads .env variables)

// 2. Import our model
const Document = require('./models/Document'); // <-- NEW

// 3. Initialize the express app
const app = express();
const PORT = process.env.PORT || 5000;

// 4. Apply middleware
app.use(cors());
app.use(express.json());

// 5. Connect to MongoDB <-- NEW SECTION
const uri = process.env.MONGO_URI; // Get the string from .env
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
});

// 6. Define Routes
// Test route (from before)
app.get('/', (req, res) => {
  res.json({ message: 'Hello from the backend server!' });
});

// <-- NEW ROUTE: Add a new document -->
app.post('/api/documents', async (req, res) => {
  try {
    // Get title and content from the request body
    const { title, content } = req.body;

    // Create a new document using our model
    const newDocument = new Document({
      title,
      content,
    });

    // Save the new document to the database
    const savedDocument = await newDocument.save();

    // Send the saved document back as a response
    res.status(201).json(savedDocument);

  } catch (error) {
    // If something goes wrong, send an error
    res.status(400).json({ message: error.message });
  }
});

// 7. Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});