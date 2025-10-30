// src/App.js

import React from 'react';
import DocumentForm from './components/DocumentForm';
import './App.css'; // create-react-app includes this

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Semantic Search Engine</h1>
        <h2>Add a New Document</h2>
        <DocumentForm />
      </header>
    </div>
  );
}

export default App;