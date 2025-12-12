export interface Event {
  id: string;
  title: string;
  sportType: string;
  date: string;
  location: string;
  price: number;
  currency: string;
  description: string;
  imageUrl?: string;
  tags: string[];
  host: {
    name: string;
    avatar?: string;
  };
}

export const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "Friday Night Hoops",
    sportType: "Basketball",
    date: "2025-12-19T20:00:00",
    location: "Courtside Gym, Brooklyn",
    price: 10,
    currency: "USD",
    description: "Casual 5v5 game. Bring your A-game, or just bring vibes. We need 2 more players!",
    tags: ["#Competitive", "#Sweaty"],
    host: {
      name: "Mike J.",
    },
  },
  {
    id: "2",
    title: "Sunrise Yoga in the Park",
    sportType: "Yoga",
    date: "2025-12-20T07:00:00",
    location: "Central Park, Great Lawn",
    price: 15,
    currency: "USD",
    description: "Start your weekend with zen. All levels welcome. Bring your own mat.",
    tags: ["#Chill", "#MorningVibes"],
    host: {
      name: "Sarah L.",
    },
  },
  {
    id: "3",
    title: "Sunday Soccer League",
    sportType: "Soccer",
    date: "2025-12-21T14:00:00",
    location: "Riverside Park Field 2",
    price: 5,
    currency: "USD",
    description: "Friendly match. No sliding tackles allowed. Afterwards we go for drinks!",
    tags: ["#Friendly", "#Social"],
    host: {
      name: "Carlos R.",
    },
  },
];
