// src/App.js

import React from 'react';
import DocumentForm from './components/DocumentForm';
import Search from './components/search'; // <-- NEW IMPORT
import './App.css'; 

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Semantic Search Engine</h1>

        <Search /> {/* <-- NEW COMPONENT */}

        <hr className="divider" /> {/* <-- NEW DIVIDER */}

        <h2>Add a New Document</h2>
        <DocumentForm />
      </header>
    </div>
  );
}

export default App;