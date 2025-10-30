// src/components/Search.js

import React, { useState } from 'react';

// A simple component to display one search result
function SearchResult({ result }) {
  return (
    <div className="search-result">
      <h3>{result.title} (Similarity: {result.similarity.toFixed(4)})</h3>
      <p>{result.content}</p>
    </div>
  );
}

function Search() {
  // 1. State for the search query and the results
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // 2. Handle the search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setResults([]); // Clear old results

    try {
      // 3. This is the FETCH call to our NEW backend API
      const response = await fetch('http://localhost:5000/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query }), // Send the query
      });

      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setResults(data); // Set the results

    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 4. The JSX (HTML) for the search bar and results
  return (
    <div className="search-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What is a docker container?"
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className="results-container">
        {results.map((result) => (
          <SearchResult key={result._id} result={result} />
        ))}
      </div>
    </div>
  );
}

export default Search;