import { useState } from "react";
import "./PNRStatus.css";
import { getPNRStatus } from "../api/pnrApi";

function PNRStatus() {

    const [pnrNumber, setPnrNumber] = useState("");

    const [pnrData, setPnrData] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    const handleSearch = async () => {

        const pnr = pnrNumber.trim();


        if (!pnr) {

            setError("Please enter a PNR number.");
            setPnrData(null);

            return;
        }


        if (pnr.length !== 10) {

            setError(
                "PNR number must contain 10 digits."
            );

            setPnrData(null);

            return;
        }


        try {

            setLoading(true);
            setError("");
            setPnrData(null);


            const response =
                await getPNRStatus(pnr);


            setPnrData(response.data);


        } catch (error) {

            console.error(error);


            if (
                error.response &&
                error.response.status === 404
            ) {

                setError("PNR not found.");

            } else {

                setError(
                    "Unable to fetch PNR status."
                );

            }

            setPnrData(null);


        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="pnr-page">

            <h1>PNR Status</h1>

            <p className="pnr-subtitle">
                Enter your 10-digit PNR number
            </p>


            <div className="pnr-search">

                <input
                    type="text"
                    placeholder="Enter PNR Number"
                    value={pnrNumber}
                    maxLength={10}
                    onChange={(e) => {

                        const value =
                            e.target.value.replace(
                                /\D/g,
                                ""
                            );

                        setPnrNumber(value);

                    }}
                />


                <button
                    onClick={handleSearch}
                    disabled={loading}
                >

                    {loading
                        ? "Checking..."
                        : "Check PNR"}

                </button>

            </div>


            {error && (

                <p className="pnr-error">
                    {error}
                </p>

            )}


            {pnrData && (

                <div className="pnr-result">


                    {/* Train Information */}

                    <div className="pnr-card">

                        <h2>
                            🚆 {pnrData.trainName}
                        </h2>


                        <div className="pnr-info-grid">

                            <div>

                                <span>
                                    PNR
                                </span>

                                <strong>
                                    {pnrData.pnr}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Train Number
                                </span>

                                <strong>
                                    {pnrData.trainNo}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    From
                                </span>

                                <strong>
                                    {pnrData.from}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    To
                                </span>

                                <strong>
                                    {pnrData.to}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Journey Date
                                </span>

                                <strong>
                                    {pnrData.journeyDate}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Chart Status
                                </span>

                                <strong>
                                    {pnrData.chartStatus}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* Passenger Information */}

                    <div className="pnr-card">

                        <h2>
                            Passenger Details
                        </h2>


                        <div className="passenger-list">

                            {pnrData.passengers.map(
                                (passenger, index) => (

                                    <div
                                        className="passenger"
                                        key={index}
                                    >

                                        <div className="passenger-number">

                                            {index + 1}

                                        </div>


                                        <div className="passenger-info">

                                            <strong>
                                                {
                                                    passenger.name
                                                }
                                            </strong>

                                            <span>
                                                {
                                                    passenger.age
                                                } years •{" "}
                                                {
                                                    passenger.gender
                                                }
                                            </span>

                                        </div>


                                        <div className="passenger-status">

                                            <strong>
                                                {
                                                    passenger.status
                                                }
                                            </strong>

                                            <span>
                                                Seat:{" "}
                                                {
                                                    passenger.seat
                                                }
                                            </span>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    </div>


                </div>

            )}

        </div>

    );

}


export default PNRStatus;