

import { useEffect, useState } from "react";

export default function StatesList() {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getStates() {
    try {
      const response = await fetch("http://127.0.0.1:8000/products");

      if (!response.ok) {
        throw new Error("Encountered an issue while fetching products");
      }

      const data = await response.json();
      setStates(data.states || []); 
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getStates();
  }, []);

  if (loading) return <p>Loading states...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container">
      <h2>You are welcome to Nigerian states data</h2>
      <p>Know all your states information</p>
      {states.length === 0 ? (
        <p>No states found.</p>
      ) : (
        <div className="states-list">
          {states.map((state) => (
            <div key={state.id} className="state-card">
              <p><strong>Name:</strong> {state.name}</p>
              <p><strong>Capital:</strong> {state.capital}</p>
              <p><strong>Region:</strong> {state.region}</p>
              <p><strong>Population:</strong> {state.population?.toLocaleString()}</p>
              <p><strong>Landmark:</strong> {state.landmark}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

