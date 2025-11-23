
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { deleteActivity, getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function SelectedActivity({ syncActivities }) {
  const { id } = useParams(); // Get activity ID from URL
  const { token } = useAuth();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all activities, then find the one with matching ID
  useEffect(() => {
    async function loadActivity() {
      setLoading(true);
      setError(null);
      try {
        const activities = await getActivities(); // fetch all
        const found = activities.find(a => String(a.id) === id);
        if (!found) {
          setError("Activity not found");
        } else {
          setActivity(found);
        }
      } catch (err) {
        setError(err.message || "Failed to load activities");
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

