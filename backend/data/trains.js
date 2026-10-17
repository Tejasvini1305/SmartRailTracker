const trains = [
    {
        trainNo: "22223",
        name: "Vande Bharat Express",
        from: "Mumbai CSMT",
        to: "Pune Junction",
        departure: "06:05 AM",
        arrival: "09:25 AM",
        duration: "3h 20m",
        status: "On Time",
        runs: "Daily",

        stations: [
            {
                name: "Mumbai CSMT",
                time: "06:05 AM",
                position: [18.9402, 72.8356]
            },
            {
                name: "Dadar",
                time: "06:20 AM",
                position: [19.0183, 72.8420]
            },
            {
                name: "Thane",
                time: "06:50 AM",
                position: [19.2183, 72.9781]
            },
            {
                name: "Kalyan",
                time: "07:15 AM",
                position: [19.2437, 73.1355]
            },
            {
                name: "Lonavala",
                time: "08:20 AM",
                position: [18.7546, 73.4062]
            },
            {
                name: "Pune Junction",
                time: "09:25 AM",
                position: [18.5284, 73.8741]
            }
        ]
    },

    {
        trainNo: "12123",
        name: "Deccan Queen",
        from: "Mumbai CSMT",
        to: "Pune Junction",
        departure: "07:15 AM",
        arrival: "10:25 AM",
        duration: "3h 10m",
        status: "5 Min Late",
        runs: "Daily",

        stations: [
            {
                name: "Mumbai CSMT",
                time: "07:15 AM",
                position: [18.9402, 72.8356]
            },
            {
                name: "Dadar",
                time: "07:30 AM",
                position: [19.0183, 72.8420]
            },
            {
                name: "Thane",
                time: "08:00 AM",
                position: [19.2183, 72.9781]
            },
            {
                name: "Kalyan",
                time: "08:25 AM",
                position: [19.2437, 73.1355]
            },
            {
                name: "Lonavala",
                time: "09:20 AM",
                position: [18.7546, 73.4062]
            },
            {
                name: "Pune Junction",
                time: "10:25 AM",
                position: [18.5284, 73.8741]
            }
        ]
    },

    {
        trainNo: "12009",
        name: "Shatabdi Express",
        from: "Mumbai Central",
        to: "Ahmedabad",
        departure: "06:20 AM",
        arrival: "12:45 PM",
        duration: "6h 25m",
        status: "On Time",
        runs: "Daily",

        stations: [
            {
                name: "Mumbai Central",
                time: "06:20 AM",
                position: [18.9690, 72.8194]
            },
            {
                name: "Borivali",
                time: "07:00 AM",
                position: [19.2307, 72.8567]
            },
            {
                name: "Surat",
                time: "09:30 AM",
                position: [21.1702, 72.8311]
            },
            {
                name: "Vadodara",
                time: "11:00 AM",
                position: [22.3072, 73.1812]
            },
            {
                name: "Ahmedabad",
                time: "12:45 PM",
                position: [23.0225, 72.5714]
            }
        ]
    }
];

module.exports = trains;