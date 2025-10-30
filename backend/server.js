// backend/server.js

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';
import { pipeline } from '@xenova/transformers';
import Document from './models/Document.js';

// ... (imports)

// <-- NEW HELPER FUNCTION -->
function dotProduct(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return 0; // Return 0 if vectors are invalid or different lengths
  }
  let product = 0;
  for (let i = 0; i < vecA.length; i++) {
    product += vecA[i] * vecB[i];
  }
  return product;
}


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI;
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
});

let extractor = null;

app.get('/api/documents', async (req, res) => {
  try {
    const documents = await Document.find({});
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the backend server!' });
});

app.post('/api/documents', async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!extractor) {
      return res.status(503).json({ message: "AI Model is not ready yet." });
    }
    
    const embedding = await extractor(content, {
      pooling: 'mean',
      normalize: true
    });

    const vectorArray = Array.from(embedding.data);

    const newDocument = new Document({
      title,
      content,
      contentVector: vectorArray
    });

    const savedDocument = await newDocument.save();
    res.status(201).json(savedDocument);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// <-- NEW ROUTE: Semantic Search -->
app.post('/api/search', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || !extractor) {
      return res.status(400).json({ message: "Invalid query or AI model not ready." });
    }

    // 1. Generate a vector for the user's search query
    const queryEmbedding = await extractor(query, {
      pooling: 'mean',
      normalize: true
    });
    const queryVector = Array.from(queryEmbedding.data);

    // 2. Get all documents from the database
    // (This is okay for a small project. For millions of docs, we'd use a real vector DB.)
    const allDocuments = await Document.find({});

    // 3. Calculate the similarity for each document
    const scoredDocuments = allDocuments.map(doc => {
      // Calculate similarity using dot product
      const similarity = dotProduct(queryVector, doc.contentVector);
      
      // Return the document's data along with its score
      return {
        _id: doc._id,
        title: doc.title,
        content: doc.content,
        similarity: similarity 
      };
    });

    // 4. Sort the documents by similarity (highest score first)
    scoredDocuments.sort((a, b) => b.similarity - a.similarity);

    // 5. Return the top 3 most-similar documents
    res.json(scoredDocuments.slice(0, 3));

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  
  console.log("Loading AI model... (This may take a moment)");
  extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  console.log("AI Model loaded successfully!");
});