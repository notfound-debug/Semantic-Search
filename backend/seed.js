// backend/seed.js

const mongoose = require('mongoose');
const Document = require('./models/Document');
require('dotenv').config();

// 1. Define our sample technical documents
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

// 2. Define the main function to seed the database
const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear existing documents
    await Document.deleteMany({});
    console.log("Cleared existing documents.");

    // Insert the sample documents
    await Document.insertMany(sampleDocuments);
    console.log("Sample documents inserted!");

  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    // Disconnect from the database
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

// 3. Run the seed function
seedDB();