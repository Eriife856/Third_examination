


import { useEffect, useState } from "react";
import StateCard from "./StateCard";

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
    } catch (err) {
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
            <StateCard key={state.id} state={state} />
          ))}
        </div>
      )}
    </div>
  );
}

