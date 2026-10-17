import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTrainByNumber } from "../api/trainApi";
import TrainMap from "../components/TrainMap/TrainMap";
import "./TrainDetails.css";

function TrainDetails() {

    const { trainNo } = useParams();

    const navigate = useNavigate();

    const [train, setTrain] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // =====================================
    // FETCH TRAIN
    // =====================================

    useEffect(() => {

        const fetchTrain = async () => {

            try {

                setLoading(true);
                setError("");

                const response =
                    await getTrainByNumber(trainNo);

                setTrain(response.data);

            } catch (error) {

                console.error(error);

                setError("Train not found.");

            } finally {

                setLoading(false);

            }

        };

        fetchTrain();

    }, [trainNo]);


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (

            <div className="train-details-page">

                <h2>
                    Loading train details...
                </h2>

            </div>

        );

    }


    // =====================================
    // ERROR
    // =====================================

    if (error) {

        return (

            <div className="train-details-page">

                <h2>
                    {error}
                </h2>

                <button
                    onClick={() => navigate("/search-train")}
                >
                    ← Back to Search
                </button>

            </div>

        );

    }


    // =====================================
    // SAFETY CHECK
    // =====================================

    if (!train) {

        return (

            <div className="train-details-page">

                <h2>
                    Train information unavailable.
                </h2>

            </div>

        );

    }


    return (

        <div className="train-details-page">


            {/* =================================
                HEADER
            ================================== */}

            <div className="train-details-header">

                <h1>
                    🚆 {train.name}
                </h1>

                <p>
                    Train Number:{" "}
                    <strong>
                        {train.trainNo}
                    </strong>
                </p>

            </div>


            {/* =================================
                MAIN TRAIN INFORMATION
            ================================== */}

            <div className="train-details-card">

                <div className="route-info">


                    {/* FROM */}

                    <div>

                        <span>
                            From
                        </span>

                        <strong>
                            {train.from}
                        </strong>

                        <small>
                            {train.departure}
                        </small>

                    </div>


                    {/* ARROW */}

                    <div className="route-arrow">

                        →

                    </div>


                    {/* TO */}

                    <div>

                        <span>
                            To
                        </span>

                        <strong>
                            {train.to}
                        </strong>

                        <small>
                            {train.arrival}
                        </small>

                    </div>

                </div>


                {/* =================================
                    SUMMARY
                ================================== */}

                <div className="train-summary">


                    <div>

                        <span>
                            Duration
                        </span>

                        <strong>
                            {train.duration}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Runs
                        </span>

                        <strong>
                            {train.runs}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Status
                        </span>

                        <strong>
                            {train.status}
                        </strong>

                    </div>

                </div>


                {/* =================================
                    LIVE TRACKING BUTTON
                ================================== */}

                <div className="train-actions">

                    <button
                        onClick={() =>
                            navigate(
                                `/live-status?train=${train.trainNo}`
                            )
                        }
                    >

                        🚆 Track Live Train

                    </button>

                </div>

            </div>


            {/* =================================
                ROUTE TIMELINE
            ================================== */}

            <div className="train-details-card">

                <h2>
                    🛤️ Route & Stations
                </h2>


                <div className="station-list">

                    {train.stations.map(
                        (station, index) => {

                            const isFirst =
                                index === 0;

                            const isLast =
                                index ===
                                train.stations.length - 1;


                            return (

                                <div
                                    className="station-item"
                                    key={
                                        station._id ||
                                        index
                                    }
                                >


                                    {/* MARKER */}

                                    <div className="station-marker">

                                        {isFirst
                                            ? "🟢"
                                            : isLast
                                            ? "🔴"
                                            : "⚪"}

                                    </div>


                                    {/* CONNECTING LINE */}

                                    {!isLast && (

                                        <div className="station-line">
                                        </div>

                                    )}


                                    {/* STATION INFORMATION */}

                                    <div className="station-info">

                                        <strong>
                                            {station.name}
                                        </strong>

                                        <span>
                                            🕐 {station.time}
                                        </span>

                                    </div>

                                </div>

                            );

                        }
                    )}

                </div>

            </div>


            {/* =================================
                ROUTE MAP
            ================================== */}

            <div className="train-details-card">

                <h2>
                    🗺️ Train Route Map
                </h2>

                <TrainMap
                    train={train}
                    currentStationIndex={0}
                />

            </div>


            {/* =================================
                BACK BUTTON
            ================================== */}

            <div className="train-back-button">

                <button
                    onClick={() =>
                        navigate("/search-train")
                    }
                >

                    ← Back to Search

                </button>

            </div>

        </div>

    );

}

export default TrainDetails;