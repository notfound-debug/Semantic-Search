// src/components/DocumentForm.js

import React, { useState } from 'react';

function DocumentForm() {
  // 1. Use state to hold the form data
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // 2. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the browser from refreshing the page

    // This is the data we will send to the backend
    const documentData = { title, content };

    try {
      // 3. This is the FETCH call to your backend API
      const response = await fetch('http://localhost:5000/api/documents', {
        method: 'POST', // We are creating data, so we use POST
        headers: {
          'Content-Type': 'application/json', // Tell the server we're sending JSON
        },
        body: JSON.stringify(documentData), // Convert our JS object to a JSON string
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const savedDocument = await response.json();
      alert('Document saved successfully!');
      console.log(savedDocument);

      // Clear the form
      setTitle('');
      setContent('');

    } catch (error) {
      alert('Failed to save document: ' + error.message);
    }
  };

  // 4. This is the JSX (HTML) for the form
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Content:</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <button type="submit">Add Document</button>
    </form>
  );
}

export default DocumentForm;