import { useEffect, useState } from "react";
import "./SearchTrain.css";
import TrainCard from "../components/TrainCard/TrainCard";
import stations from "../data/stations";
import { getTrains } from "../api/trainApi";

function SearchTrain() {

    const [fromStation, setFromStation] = useState("");
    const [toStation, setToStation] = useState("");
    const [journeyDate, setJourneyDate] = useState("");

    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);

    const [trains, setTrains] = useState([]);
    const [filteredTrains, setFilteredTrains] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ================================
    // GET TRAINS FROM BACKEND
    // ================================

    useEffect(() => {

        const fetchTrains = async () => {

            try {

                const response = await getTrains();

                setTrains(response.data);

                // Don't show all trains initially
                setFilteredTrains([]);

            } catch (error) {

                console.error(error);

                setError("Unable to load trains.");

            } finally {

                setLoading(false);

            }

        };

        fetchTrains();

    }, []);


    // ================================
    // SWAP FROM AND TO
    // ================================

    const handleSwap = () => {

        const temp = fromStation;

        setFromStation(toStation);
        setToStation(temp);

        setFromSuggestions([]);
        setToSuggestions([]);

        setError("");

    };


    // ================================
    // SEARCH TRAINS
    // ================================

    const handleSearch = () => {

        // Clear previous error
        setError("");


        // -----------------------------
        // CHECK FROM STATION
        // -----------------------------

        if (!fromStation.trim()) {

            setError("Please select From station");

            return;
        }


        // -----------------------------
        // CHECK TO STATION
        // -----------------------------

        if (!toStation.trim()) {

            setError("Please select To station");

            return;
        }


        // -----------------------------
        // CHECK SAME STATION
        // -----------------------------

        if (
            fromStation.trim().toLowerCase() ===
            toStation.trim().toLowerCase()
        ) {

            setError(
                "From and To stations cannot be the same"
            );

            return;
        }


        // -----------------------------
        // CHECK JOURNEY DATE
        // -----------------------------

        if (!journeyDate) {

            setError("Please select journey date");

            return;
        }


        // -----------------------------
        // GET TODAY'S DATE
        // -----------------------------

        const today = new Date();

        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");


        // -----------------------------
        // CHECK PAST DATE
        // -----------------------------

        if (journeyDate < todayString) {

            setError(
                "Journey date cannot be in the past"
            );

            return;
        }


        // -----------------------------
        // CONVERT TO LOWERCASE
        // -----------------------------

        const from =
            fromStation.trim().toLowerCase();

        const to =
            toStation.trim().toLowerCase();


        // -----------------------------
        // FILTER TRAINS
        // -----------------------------

        const result = trains.filter((train) => {

            const stationNames = train.stations.map(
                (station) =>
                    station.name.toLowerCase()
            );


            const fromIndex =
                stationNames.indexOf(from);

            const toIndex =
                stationNames.indexOf(to);


            return (
                fromIndex !== -1 &&
                toIndex !== -1 &&
                fromIndex < toIndex
            );

        });


        // -----------------------------
        // SET SEARCH RESULTS
        // -----------------------------

        setFilteredTrains(result);


        // -----------------------------
        // NO TRAINS FOUND
        // -----------------------------

        if (result.length === 0) {

            setError(
                `No trains found from ${fromStation} to ${toStation}`
            );

        }

    };


    // ================================
    // JSX
    // ================================

    return (

        <div className="search-page">

            <h1>Search Trains</h1>


            <div className="search-form">


                {/* =========================
                    FROM STATION
                ========================== */}

                <div className="input-group">

                    <input
                        type="text"
                        placeholder="From Station"
                        value={fromStation}

                        onChange={(e) => {

                            const value =
                                e.target.value;

                            setFromStation(value);

                            setError("");


                            const result = value
                                ? stations.filter(
                                    (station) =>
                                        station
                                            .toLowerCase()
                                            .includes(
                                                value.toLowerCase()
                                            )
                                )
                                : [];


                            setFromSuggestions(result);

                        }}

                    />


                    {/* FROM SUGGESTIONS */}

                    {fromSuggestions.length > 0 && (

                        <div className="suggestions">

                            {fromSuggestions.map(
                                (station, index) => (

                                    <div
                                        key={index}
                                        className="suggestion-item"

                                        onClick={() => {

                                            setFromStation(
                                                station
                                            );

                                            setFromSuggestions(
                                                []
                                            );

                                        }}

                                    >

                                        📍 {station}

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>


                {/* =========================
                    SWAP BUTTON
                ========================== */}

                <button
                    type="button"
                    className="swap-button"
                    onClick={handleSwap}
                >
                    ⇄
                </button>


                {/* =========================
                    TO STATION
                ========================== */}

                <div className="input-group">

                    <input
                        type="text"
                        placeholder="To Station"
                        value={toStation}

                        onChange={(e) => {

                            const value =
                                e.target.value;

                            setToStation(value);

                            setError("");


                            const result = value
                                ? stations.filter(
                                    (station) =>
                                        station
                                            .toLowerCase()
                                            .includes(
                                                value.toLowerCase()
                                            )
                                )
                                : [];


                            setToSuggestions(result);

                        }}

                    />


                    {/* TO SUGGESTIONS */}

                    {toSuggestions.length > 0 && (

                        <div className="suggestions">

                            {toSuggestions.map(
                                (station, index) => (

                                    <div
                                        key={index}
                                        className="suggestion-item"

                                        onClick={() => {

                                            setToStation(
                                                station
                                            );

                                            setToSuggestions(
                                                []
                                            );

                                        }}

                                    >

                                        📍 {station}

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>


                {/* =========================
                    JOURNEY DATE
                ========================== */}

                <input
                    type="date"
                    value={journeyDate}

                    min={
                        new Date()
                            .toISOString()
                            .split("T")[0]
                    }

                    onChange={(e) => {

                        setJourneyDate(
                            e.target.value
                        );

                        setError("");

                    }}

                />


                {/* =========================
                    SEARCH BUTTON
                ========================== */}

                <button
                    type="button"
                    onClick={handleSearch}
                >
                    Search Trains
                </button>

            </div>


            {/* =========================
                ERROR MESSAGE
            ========================== */}

            {error && (

                <div className="search-error">

                    {error}

                </div>

            )}


            {/* =========================
                RESULTS
            ========================== */}

            <div className="results">

                {loading ? (

                    <h2>
                        Loading trains...
                    </h2>

                ) : filteredTrains.length > 0 ? (

                    filteredTrains.map((train) => (

                        <TrainCard
                            key={train.trainNo}
                            train={train}
                        />

                    ))

                ) : !error ? (

                    <h2>
                        Enter your journey details
                        and search for trains.
                    </h2>

                ) : null}

            </div>

        </div>

    );

}

export default SearchTrain;