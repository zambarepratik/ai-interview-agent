import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import StartInterview from "../pages/Interview/StartInterview";
import Interview from "../pages/Interview/Interview";
import Result from "../pages/Interview/Result";
import Profile from "../pages/Interview/Profile";
import History from "../pages/Interview/History";


function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={<Dashboard />}
            />

            <Route
                path="/start-interview"
                element={<StartInterview />}
            />

            {/* Interview */}

            <Route
                path="/interview/:id"
                element={<Interview />}
            />

            {/* Profile */}

            <Route
                path="/profile"
                element={<Profile />}
            />

            {/* New Interview Result */}

            <Route
                path="/result"
                element={<Result />}
            />

            {/* History Result */}

            <Route
                path="/result/:id"
                element={<Result />}
            />

            {/* Interview History */}

            <Route
                path="/history"
                element={<History />}
            />

        </Routes>

    );

}

export default AppRoutes;