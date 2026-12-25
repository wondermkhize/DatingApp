export type Prompt = {
  id: string;
  question: string;
  answer: string;
};

export type ProfileCard = {
  id: string;
  name: string;
  age: number;
  city: string;
  job: string;
  intent: "Relationship" | "Long-term, open to short" | "Figuring it out";
  bio: string;
  interests: string[];
  photo: string;
  photos: string[];
  prompts: Prompt[];
  verified: boolean;
  lastActive: string;
};

export const demoProfiles: ProfileCard[] = [
  {
    id: "1",
    name: "Amina",
    age: 28,
    city: "Johannesburg",
    job: "Product designer",
    intent: "Relationship",
    bio: "Weekend markets, vinyl, and someone who laughs easily.",
    interests: ["Music", "Food", "Travel", "Design"],
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    ],
    prompts: [
      {
        id: "p1",
        question: "A life goal of mine",
        answer: "Design something used by a million people — then disappear to Lisbon for a month.",
      },
      {
        id: "p2",
        question: "Together we could",
        answer: "Argue about the best bunny chow spot, then actually go try three of them.",
      },
      {
        id: "p3",
        question: "I'm looking for",
        answer: "Someone emotionally available who texts back and plans a real date.",
      },
    ],
    verified: true,
    lastActive: "Active now",
  },
  {
    id: "2",
    name: "Theo",
    age: 31,
    city: "Cape Town",
    job: "Software engineer",
    intent: "Long-term, open to short",
    bio: "Trail runs at sunrise. Looking for a partner in curiosity.",
    interests: ["Outdoors", "Coffee", "Design", "Climbing"],
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
    ],
    prompts: [
      {
        id: "p1",
        question: "My simple pleasures",
        answer: "Flat white after a Table Mountain run. Silence counts as a conversation.",
      },
      {
        id: "p2",
        question: "The way to win me over is",
        answer: "Book the hard reservation and still show up early.",
      },
      {
        id: "p3",
        question: "Change my mind about",
        answer: "That coding and creativity are separate skills.",
      },
    ],
    verified: true,
    lastActive: "2h ago",
  },
  {
    id: "3",
    name: "Lerato",
    age: 26,
    city: "Durban",
    job: "Brand strategist",
    intent: "Relationship",
    bio: "Books, beaches, and building something meaningful together.",
    interests: ["Reading", "Ocean", "Art", "Wine"],
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
    ],
    prompts: [
      {
        id: "p1",
        question: "I'll fall for you if",
        answer: "You remember the small things and never make me feel like an option.",
      },
      {
        id: "p2",
        question: "Best travel story",
        answer: "Missed a ferry in Greece, made three friends, found a better island.",
      },
      {
        id: "p3",
        question: "Dating me is like",
        answer: "A playlist that starts soft and ends unforgettable.",
      },
    ],
    verified: false,
    lastActive: "Yesterday",
  },
  {
    id: "4",
    name: "Noah",
    age: 29,
    city: "Pretoria",
    job: "Founder",
    intent: "Figuring it out",
    bio: "Building in public. Soft evenings after hard days.",
    interests: ["Startups", "Gym", "Photography", "Jazz"],
    photo:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=1200&q=80",
    ],
    prompts: [
      {
        id: "p1",
        question: "Unusual skills",
        answer: "I can parallel park a bakkie in one move and cook a proper risotto.",
      },
      {
        id: "p2",
        question: "Green flags I look for",
        answer: "Ambition without ego. Kindness when no one is watching.",
      },
      {
        id: "p3",
        question: "First date idea",
        answer: "Gallery + late dinner. No phones on the table.",
      },
    ],
    verified: true,
    lastActive: "Active now",
  },
];
