// backend/seed.js

import mongoose from 'mongoose';
import Document from './models/Document.js'; // <-- Changed this
import 'dotenv/config'; // <-- Changed this
import { pipeline } from '@xenova/transformers'; // <-- Changed this

const sampleDocuments = [
  {
    title: "React Hooks: useState",
    content: "The useState hook lets you add React state to function components. You call it with the initial state value, and it returns a pair of values: the current state and a function that updates it. For example: const [count, setCount] = useState(0);"
  },
  {
    title: "Node.js Event Loop",
    content: "The Node.js event loop is what allows Node.js to perform non-blocking I/O operations — despite the fact that JavaScript is single-threaded — by offloading operations to the system kernel whenever possible. Most modern kernels are multi-threaded."
  },
  {
    title: "MERN Stack Overview",
    content: "MERN stands for MongoDB, Express, React, and Node.js. It is a full-stack JavaScript framework for building modern web applications. MongoDB is a NoSQL database, Express is a backend web server, React is a frontend library, and Node.js is the JavaScript runtime."
  },
  {
    title: "Docker Containers",
    content: "A Docker container is a lightweight, standalone, executable package of software that includes everything needed to run an application: code, runtime, system tools, libraries, and settings. Containers isolate software from its environment."
  },
  {
    title: "What is an API?",
    content: "API stands for Application Programming Interface. It is a set of rules and protocols that allows different software applications to communicate with each other. A RESTful API uses HTTP requests to GET, PUT, POST, and DELETE data."
  }
];

const seedDB = async () => {
  try {
    console.log("Loading AI model for seeding... (This may take a moment)");
    const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    console.log("AI Model loaded.");

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    await Document.deleteMany({});
    console.log("Cleared existing documents.");

    console.log("Generating embeddings for sample documents...");
    
    for (const doc of sampleDocuments) {
      const embedding = await extractor(doc.content, {
        pooling: 'mean', normalize: true
      });
      const vectorArray = Array.from(embedding.data);
      
      const newDoc = new Document({
        title: doc.title,
        content: doc.content,
        contentVector: vectorArray
      });
      await newDoc.save();
    }

    console.log("Sample documents with vectors inserted!");

  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedDB();