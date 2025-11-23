import { Routes, Route } from "react-router";

import Register from "./auth/Register";
import Login from "./auth/Login";
import Layout from "./layout/Layout";
//import ActivitiesPage from "./activities/ActivitiesPage";
//import Error404 from "./Error404.jsx";
//import Activity from "./Activities/ActivityList";
import SelectedActivity from "./activities/SelectedActivity";
import ActivityList from "./activities/ActivityList"

/**
 * Fitness Trackr is a platform where fitness enthusiasts can share their workouts and
 * discover new routines. Anyone can browse the site and make an account, and users with an
 * account will be able to upload and manage their own activities.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="ActivityList" element={<ActivityList />} />
        <Route path="/activity/:id" element={<SelectedActivity />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  )

  //activities/:id uses id as dynamic segment so it can be grabbed from api

}
