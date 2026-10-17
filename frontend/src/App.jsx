import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import SearchTrain from "./pages/SearchTrain";
import PNRStatus from "./pages/PNRStatus";
import About from "./pages/About";
import TrainDetails from "./pages/TrainDetails";
import LiveStatus from "./pages/LiveStatus";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/live-status"
                    element={<LiveStatus />}
                />

                <Route
                    path="/search-train"
                    element={<SearchTrain />}
                />

                <Route
                    path="/pnr-status"
                    element={<PNRStatus />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/train/:trainNo"
                    element={<TrainDetails />}
                />
            </Routes>
        </>
    );
}

export default App;