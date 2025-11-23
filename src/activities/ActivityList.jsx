
import { useState, useEffect } from "react";
import { getActivities, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext"; 
import { Link } from "react-router";

export default function ActivityList({ syncActivities }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadActivities() {
      setLoading(true);
      setError(null);
      try {
        const data = await getActivities(); // fetch from API
        setActivities(data);
      } catch (err) {
        setError(err.message || "Failed to load activities");
      } finally {
        setLoading(false);
      }
    }

    loadActivities();
  }, [syncActivities]);

  if (loading) return <p>Loading activities...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (activities.length === 0) return <p>No activities found</p>;

  return (
    <ul>
      {activities.map((activity) => (
        <ActivityListItem
          key={activity.id}
          activity={activity}
          syncActivities={loadActivities} // refresh after delete
        />
      ))}
    </ul>
  );
}

function ActivityListItem({ activity, syncActivities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDelete = async () => {
    setError(null);
    try {
      await deleteActivity(token, activity.id);
      syncActivities();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <li>
      <Link to={`/activity/${activity.id}`}>{activity.name}</Link>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </li>
  );
}

