
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTrains } from "../../api/trainApi";
import "./PopularTrains.css";

function PopularTrains() {
    const navigate = useNavigate();

    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTrains = async () => {
            try {
                const response = await getTrains();
                setTrains(response.data);
            } catch (err) {
                console.error("Failed to load trains:", err);
                setError("Unable to load trains. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchTrains();
    }, []);

    return (
        <section className="popular-trains">
            <div className="popular-trains-heading">
                <div>
                    <p className="section-eyebrow">EXPLORE OUR NETWORK</p>
                    <h2>Trains in SmartRailTracker</h2>
                    <p className="section-description">
                        Discover available trains and explore their routes.
                    </p>
                </div>

                <button
                    className="view-all-trains"
                    onClick={() => navigate("/search-train")}
                >
                    Search All Trains →
                </button>
            </div>

            {loading ? (
                <p className="train-message">Loading trains...</p>
            ) : error ? (
                <p className="train-message train-error">{error}</p>
            ) : trains.length === 0 ? (
                <p className="train-message">
                    No trains have been added yet.
                </p>
            ) : (
                <div className="train-container">
                    {trains.map((train) => (
                        <article
                            className="train-card"
                            key={train._id || train.trainNo}
                        >
                            <div className="train-card-icon">🚆</div>

                            <p className="train-number">
                                TRAIN NO. {train.trainNo}
                            </p>

                            <h3>{train.name}</h3>

                            <div className="train-route">
                                <div>
                                    <span>FROM</span>
                                    <strong>{train.from}</strong>
                                </div>

                                <span className="train-route-arrow">→</span>

                                <div>
                                    <span>TO</span>
                                    <strong>{train.to}</strong>
                                </div>
                            </div>

                            <div className="train-card-footer">
                                <span>
                                    {train.duration || "Schedule available"}
                                </span>

                                <button
                                    onClick={() =>
                                        navigate(`/train/${train.trainNo}`)
                                    }
                                >
                                    View Details →
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default PopularTrains;
