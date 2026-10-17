import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline
} from "react-leaflet";

import { useEffect, useState } from "react";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import "./TrainMap.css";


// =====================================
// TRAIN ICON
// =====================================

const trainIcon = L.divIcon({

    className: "train-marker",

    html: `
        <div class="train-icon">
            🚆
        </div>
    `,

    iconSize: [45, 45],

    iconAnchor: [22, 22]

});


// =====================================
// TRAIN MAP
// =====================================

function TrainMap({
    train,
    currentStationIndex = 0
}) {

    // =====================================
    // GET VALID STATIONS
    // =====================================

    const stations = train?.stations?.filter(
        (station) =>
            station.position &&
            station.position.length === 2
    ) || [];


    // =====================================
    // ROUTE COORDINATES
    // =====================================

    const routeCoordinates =
        stations.map(
            (station) => station.position
        );


    // =====================================
    // CURRENT INDEX
    // =====================================

    const safeIndex = Math.min(
        currentStationIndex,
        Math.max(stations.length - 1, 0)
    );


    // =====================================
    // CURRENT STATION
    // =====================================

    const currentStation =
        stations[safeIndex];


    // =====================================
    // NEXT STATION
    // =====================================

    const nextStation =
        stations[safeIndex + 1];


    // =====================================
    // TRAIN POSITION
    // =====================================

    const [trainPosition, setTrainPosition] =
        useState(
            currentStation?.position || null
        );


    // =====================================
    // ANIMATE TRAIN
    // =====================================

    useEffect(() => {

        if (!currentStation?.position) {
            return;
        }


        // If there is no next station,
        // keep train at current station.

        if (!nextStation?.position) {

            setTrainPosition(
                currentStation.position
            );

            return;

        }


        const start =
            currentStation.position;

        const end =
            nextStation.position;


        const duration = 2800;

        const startTime =
            performance.now();


        let animationFrame;


        const animate = (currentTime) => {

            const elapsed =
                currentTime - startTime;


            const progress =
                Math.min(
                    elapsed / duration,
                    1
                );


            const latitude =
                start[0] +
                (end[0] - start[0]) *
                progress;


            const longitude =
                start[1] +
                (end[1] - start[1]) *
                progress;


            setTrainPosition([
                latitude,
                longitude
            ]);


            if (progress < 1) {

                animationFrame =
                    requestAnimationFrame(
                        animate
                    );

            }

        };


        animationFrame =
            requestAnimationFrame(
                animate
            );


        return () => {

            cancelAnimationFrame(
                animationFrame
            );

        };

    }, [
        safeIndex,
        currentStation?.position,
        nextStation?.position
    ]);


    // =====================================
    // NO TRAIN
    // =====================================

    if (!train) {

        return (
            <div>
                Train data not available.
            </div>
        );

    }


    // =====================================
    // NO STATIONS
    // =====================================

    if (stations.length === 0) {

        return (
            <div>
                Station location data not available.
            </div>
        );

    }


    // =====================================
    // MAP CENTER
    // =====================================

    const center =
        trainPosition ||
        routeCoordinates[0];


    // =====================================
    // JSX
    // =====================================

    return (

        <div className="train-map-container">


            {/* ================================
                DEBUG INFORMATION
            ================================= */}

            <div className="map-status">

                <strong>
                    Current Location:
                </strong>{" "}

                {currentStation?.name ||
                    "Unknown"}

                {nextStation && (

                    <>
                        {" → "}
                        <strong>
                            {nextStation.name}
                        </strong>
                    </>

                )}

            </div>


            {/* ================================
                MAP
            ================================= */}

            <MapContainer
                center={center}
                zoom={9}
                style={{
                    height: "500px",
                    width: "100%"
                }}
            >


                {/* ============================
                    OPEN STREET MAP
                ============================= */}

                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />


                {/* ============================
                    ROUTE LINE
                ============================= */}

                <Polyline
                    positions={routeCoordinates}
                />


                {/* ============================
                    ALL STATION MARKERS
                ============================= */}

                {stations.map(
                    (station, index) => (

                        <Marker
                            key={
                                station._id ||
                                index
                            }
                            position={
                                station.position
                            }
                        >

                            <Popup>

                                <strong>
                                    {station.name}
                                </strong>

                                <br />

                                🕐 {station.time}

                            </Popup>

                        </Marker>

                    )
                )}


                {/* ============================
                    MOVING TRAIN
                ============================= */}

                {trainPosition && (

                    <Marker
                        position={trainPosition}
                        icon={trainIcon}
                    >

                        <Popup>

                            🚆{" "}

                            <strong>
                                {train.name}
                            </strong>

                            <br />

                            Current:

                            {" "}

                            {currentStation?.name}

                            {nextStation && (

                                <>
                                    <br />

                                    Next:

                                    {" "}

                                    {nextStation.name}
                                </>

                            )}

                        </Popup>

                    </Marker>

                )}

            </MapContainer>

        </div>

    );

}

export default TrainMap;