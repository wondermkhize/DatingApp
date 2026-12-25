export type Profile = {
  id: string;
  name: string;
  age: number;
  city: string;
  bio: string;
  interests: string[];
  photo: string;
  vibe: string;
};

export const profiles: Profile[] = [
  {
    id: "1",
    name: "Amina",
    age: 28,
    city: "Johannesburg",
    bio: "Weekend markets, vinyl, and someone who laughs easily.",
    interests: ["Music", "Food", "Travel"],
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
    vibe: "Warm & curious",
  },
  {
    id: "2",
    name: "Theo",
    age: 31,
    city: "Cape Town",
    bio: "Trail runs at sunrise. Looking for a partner in curiosity.",
    interests: ["Outdoors", "Coffee", "Design"],
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
    vibe: "Calm explorer",
  },
  {
    id: "3",
    name: "Lerato",
    age: 26,
    city: "Durban",
    bio: "Books, beaches, and building something meaningful together.",
    interests: ["Reading", "Ocean", "Art"],
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=1200&q=80",
    vibe: "Creative soul",
  },
  {
    id: "4",
    name: "Noah",
    age: 29,
    city: "Pretoria",
    bio: "Late-night cooking, indie films, and honest conversations.",
    interests: ["Film", "Cooking", "Fitness"],
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    vibe: "Grounded romantic",
  },
];
