import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getTrainByNumber } from "../api/trainApi";
import TrainMap from "../components/TrainMap/TrainMap";
import "./LiveStatus.css";

function LiveStatus() {

    const [searchParams] = useSearchParams();

    const trainFromUrl = searchParams.get("train");

    const [trainNumber, setTrainNumber] = useState(
        trainFromUrl || ""
    );

    const [train, setTrain] = useState(null);

    const [currentStationIndex, setCurrentStationIndex] =
        useState(0);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // =====================================
    // GET TRAIN NUMBER FROM URL
    // =====================================

    useEffect(() => {

        if (trainFromUrl) {

            setTrainNumber(trainFromUrl);

        }

    }, [trainFromUrl]);


    // =====================================
    // LOAD TRAIN AUTOMATICALLY
    // =====================================

    useEffect(() => {

        if (!trainFromUrl) {
            return;
        }

        const fetchTrain = async () => {

            try {

                setLoading(true);
                setError("");

                const response =
                    await getTrainByNumber(trainFromUrl);

                setTrain(response.data);

                setCurrentStationIndex(0);

            } catch (error) {

                console.error(error);

                setError("Train not found.");

                setTrain(null);

            } finally {

                setLoading(false);

            }

        };

        fetchTrain();

    }, [trainFromUrl]);


    // =====================================
    // MOVE TRAIN
    // =====================================

    useEffect(() => {

        if (!train || !train.stations) {
            return;
        }

        const stationCount =
            train.stations.length;

        if (stationCount <= 1) {
            return;
        }

        const interval = setInterval(() => {

            setCurrentStationIndex((previousIndex) => {

                if (
                    previousIndex >=
                    stationCount - 1
                ) {

                    return 0;

                }

                return previousIndex + 1;

            });

        }, 3000);


        return () => {

            clearInterval(interval);

        };

    }, [train]);


    // =====================================
    // SEARCH TRAIN
    // =====================================

    const handleSearch = async () => {

        if (!trainNumber.trim()) {

            setError(
                "Please enter train number"
            );

            return;

        }

        try {

            setLoading(true);
            setError("");
            setTrain(null);

            const response =
                await getTrainByNumber(
                    trainNumber.trim()
                );

            setTrain(response.data);

            setCurrentStationIndex(0);

        } catch (error) {

            console.error(error);

            setError("Train not found.");

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // CURRENT / NEXT STATION
    // =====================================

    const currentStation =
        train?.stations?.[currentStationIndex];

    const nextStation =
        train?.stations?.[
            currentStationIndex + 1
        ];


    // =====================================
    // PROGRESS
    // =====================================

    let progress = 0;

    if (train?.stations?.length > 1) {

        progress =
            (currentStationIndex /
                (train.stations.length - 1)) *
            100;

    }


    // =====================================
    // JSX
    // =====================================

    return (

        <div className="live-status-page">


            <h1>
                🚆 Live Train Status
            </h1>


            {/* =================================
                SEARCH
            ================================== */}

            <div className="live-search">

                <input
                    type="text"
                    placeholder="Enter Train Number"
                    value={trainNumber}
                    onChange={(e) => {

                        setTrainNumber(
                            e.target.value
                        );

                    }}
                />

                <button
                    onClick={handleSearch}
                >
                    Track Train
                </button>

            </div>


            {/* =================================
                LOADING
            ================================== */}

            {loading && (

                <h2>
                    Loading train...
                </h2>

            )}


            {/* =================================
                ERROR
            ================================== */}

            {error && (

                <div className="live-error">

                    {error}

                </div>

            )}


            {/* =================================
                TRAIN INFORMATION
            ================================== */}

            {train && !loading && (

                <>

                    <div className="live-card">

                        <h2>
                            🚆 {train.name}
                        </h2>

                        <p>
                            Train Number:{" "}
                            <strong>
                                {train.trainNo}
                            </strong>
                        </p>


                        {/* CURRENT LOCATION */}

                        <div className="current-location">

                            <span>
                                Current Location
                            </span>

                            <strong>
                                📍{" "}
                                {currentStation?.name ||
                                    "Unknown"}
                            </strong>

                        </div>


                        {/* NEXT STATION */}

                        <div className="next-location">

                            <span>
                                Next Station
                            </span>

                            <strong>

                                {nextStation
                                    ? `➡️ ${nextStation.name}`
                                    : "🏁 Journey completed"}

                            </strong>

                        </div>


                        {/* PROGRESS */}

                        <div className="progress-section">

                            <div className="progress-header">

                                <span>
                                    Route Progress
                                </span>

                                <strong>
                                    {Math.round(
                                        progress
                                    )}
                                    %
                                </strong>

                            </div>


                            <div className="progress-bar">

                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${progress}%`
                                    }}
                                >
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        STATION TIMELINE
                    ================================== */}

                    <div className="live-card">

                        <h2>
                            🛤️ Route Progress
                        </h2>


                        <div className="live-stations">

                            {train.stations.map(
                                (station, index) => {

                                    const isCurrent =
                                        index ===
                                        currentStationIndex;

                                    const isCompleted =
                                        index <
                                        currentStationIndex;

                                    return (

                                        <div
                                            className={
                                                "live-station " +
                                                (isCurrent
                                                    ? "current"
                                                    : "") +
                                                (isCompleted
                                                    ? "completed"
                                                    : "")
                                            }
                                            key={
                                                station._id ||
                                                index
                                            }
                                        >

                                            <div className="live-station-marker">

                                                {isCurrent
                                                    ? "🚆"
                                                    : isCompleted
                                                    ? "🟢"
                                                    : "⚪"}

                                            </div>


                                            <div className="live-station-info">

                                                <strong>
                                                    {station.name}
                                                </strong>

                                                <span>
                                                    🕐{" "}
                                                    {station.time}
                                                </span>

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    </div>


                    {/* =================================
                        MAP
                    ================================== */}

                    <div className="live-card">

                        <h2>
                            🗺️ Live Train Map
                        </h2>

                        <TrainMap
                            train={train}
                            currentStationIndex={
                                currentStationIndex
                            }
                        />

                    </div>

                </>

            )}

        </div>

    );

}

export default LiveStatus;