
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { deleteActivity, fetchActivityById } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function SelectedActivity({ syncActivities }) {
  const { id } = useParams(); // Get activity ID from the URL
  const { token } = useAuth();

  const [activity, setActivity] = useState(null); // Fetched activity
  const [loading, setLoading] = useState(true);   // Loading state
  const [error, setError] = useState(null);       // Error state

  useEffect(() => {
    async function loadActivity() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchActivityById(id); // Backend fetch
        setActivity(data);
      } catch (err) {
        setError(err.message || "Failed to load activity");
      } finally {
        setLoading(false);
      }
    }

    loadActivity();
  }, [id]);

  // Handle delete button click
  const tryDelete = async () => {
    if (!activity) return;
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      if (syncActivities) syncActivities(); // Optional callback to refresh list
    } catch (err) {
      setError(err.message || "Failed to delete activity");
    }
  };

  // Render states
  if (loading) return <p>Loading activity...</p>;
  if (error) return <p role="alert">Error: {error}</p>;
  if (!activity) return <p>Activity not found</p>;

  return (
    <div>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <h2>{activity.creatorName}</h2>

      {token && <button onClick={tryDelete}>Delete</button>}
    </div>
  );
}

