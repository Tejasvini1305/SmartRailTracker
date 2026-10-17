import { useEffect, useState } from "react";

function useTrainTracking(train) {

    const [currentStationIndex, setCurrentStationIndex] =
        useState(0);

    useEffect(() => {

        if (!train || !train.stations) {
            return;
        }

        setCurrentStationIndex(0);

        const interval = setInterval(() => {

            setCurrentStationIndex((currentIndex) => {

                if (
                    currentIndex >=
                    train.stations.length - 1
                ) {
                    return 0;
                }

                return currentIndex + 1;
            });

        }, 3000);

        return () => clearInterval(interval);

    }, [train]);

    const currentStation = train
        ? train.stations[currentStationIndex]
        : null;

    const nextStation = train
        ? train.stations[currentStationIndex + 1] || null
        : null;

    return {
        currentStationIndex,
        currentStation,
        nextStation
    };
}

export default useTrainTracking;