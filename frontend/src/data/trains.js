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
  runs: "Mon Tue Wed Thu Fri Sat Sun",

  stations: [
    {
        name: "Mumbai CSMT",
        time: "06:05 AM",
        position: [18.9402, 72.8356]
    },
    {
        name: "Dadar",
        time: "06:20 AM",
        position: [19.0183, 72.8423]
    },
    {
        name: "Thane",
        time: "06:45 AM",
        position: [19.1860, 72.9756]
    },
    {
        name: "Kalyan",
        time: "07:10 AM",
        position: [19.2403, 73.1305]
    },
    {
        name: "Lonavala",
        time: "08:25 AM",
        position: [18.7546, 73.4062]
    },
    {
        name: "Pune Junction",
        time: "09:25 AM",
        position: [18.5284, 73.8743]
    }
]
},
  {
    trainNo: "22224",
    name: "Vande Bharat Express",
    from: "Pune Junction",
    to: "Mumbai CSMT",
    departure: "05:45 PM",
    arrival: "09:05 PM",
    duration: "3h 20m",
    status: "On Time",
    runs: "Mon Tue Wed Thu Fri Sat Sun",
  },

  {
    trainNo: "12123",
    name: "Deccan Queen",
    from: "Mumbai CSMT",
    to: "Pune Junction",
    departure: "07:15 AM",
    arrival: "10:25 AM",
    duration: "3h 10m",
    status: "On Time",
    runs: "Mon Tue Wed Thu Fri Sat Sun",
  },

  {
    trainNo: "12124",
    name: "Deccan Queen",
    from: "Pune Junction",
    to: "Mumbai CSMT",
    departure: "06:00 PM",
    arrival: "09:10 PM",
    duration: "3h 10m",
    status: "On Time",
    runs: "Mon Tue Wed Thu Fri Sat Sun",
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
    runs: "Mon Tue Wed Thu Fri Sat Sun",
  },
];

export default trains;