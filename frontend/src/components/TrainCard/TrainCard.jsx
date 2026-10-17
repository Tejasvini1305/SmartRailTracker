import { useNavigate } from "react-router-dom";
import "./TrainCard.css";

function TrainCard({ train }) {

    const navigate = useNavigate();

    const handleViewDetails = () => {

        navigate(`/train/${train.trainNo}`);

    };


    return (

        <div className="train-card">

            <div className="train-card-header">

                <div>

                    <h2>🚆 {train.name}</h2>

                    <p>
                        Train No:{" "}
                        <strong>{train.trainNo}</strong>
                    </p>

                </div>

                <span className="train-status">
                    {train.status}
                </span>

            </div>


            <div className="train-route">

                <div>

                    <span>From</span>

                    <strong>
                        {train.from}
                    </strong>

                    <small>
                        {train.departure}
                    </small>

                </div>


                <div className="route-line">
                    →
                </div>


                <div>

                    <span>To</span>

                    <strong>
                        {train.to}
                    </strong>

                    <small>
                        {train.arrival}
                    </small>

                </div>

            </div>


            <div className="train-card-footer">

                <div>

                    <span>Duration</span>

                    <strong>
                        {train.duration}
                    </strong>

                </div>


                <div>

                    <span>Runs</span>

                    <strong>
                        {train.runs}
                    </strong>

                </div>


                <button
                    onClick={handleViewDetails}
                >
                    View Details
                </button>

            </div>

        </div>

    );
}

export default TrainCard;