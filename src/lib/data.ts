export type Tutor = {
  id: string;
  name: string;
  headline: string;
  subjects: string[];
  bio: string;
  qualifications: string[];
  rating: number;
  reviews: {
    studentName: string;
    comment: string;
    rating: number;
  }[];
  imageId: string;
};

export const tutors: Tutor[] = [
  {
    id: "1",
    name: "Dr. Evelyn Reed",
    headline: "PhD in Mathematics with 10+ years of teaching experience.",
    subjects: ["Mathematics", "Physics", "Calculus"],
    bio: "I am passionate about making complex mathematical concepts accessible and exciting. My teaching style is patient and tailored to each student's unique way of learning. I have helped students from high school to university level achieve their academic goals.",
    qualifications: ["PhD in Mathematics", "Certified University Lecturer", "Member of National Council of Teachers of Mathematics"],
    rating: 4.9,
    reviews: [
      { studentName: "Alice", comment: "Dr. Reed is amazing! Calculus finally makes sense.", rating: 5 },
      { studentName: "Bob", comment: "Patient and very knowledgeable. Highly recommended.", rating: 5 },
    ],
    imageId: "tutor-1",
  },
  {
    id: "2",
    name: "John Carter",
    headline: "Experienced English and Literature tutor for all ages.",
    subjects: ["English", "Literature", "Creative Writing"],
    bio: "With a Master's degree in English Literature, I specialize in helping students improve their reading comprehension, essay writing, and critical thinking skills. I believe in fostering a love for literature through engaging discussions and creative exercises.",
    qualifications: ["MA in English Literature", "TESOL Certified", "Published Author"],
    rating: 4.8,
    reviews: [
      { studentName: "Charlie", comment: "My grades in English have improved so much!", rating: 5 },
      { studentName: "Diana", comment: "Great at explaining complex literary theories.", rating: 4 },
    ],
    imageId: "tutor-2",
  },
  {
    id: "3",
    name: "Maria Garcia",
    headline: "Native Spanish speaker offering fun and interactive lessons.",
    subjects: ["Spanish", "French"],
    bio: "¡Hola! I'm a language enthusiast from Spain. I make learning Spanish fun and practical with a focus on conversational skills. We'll explore culture, music, and food to make your learning journey immersive and enjoyable. Suitable for beginners to advanced learners.",
    qualifications: ["Native Spanish Speaker", "Degree in Linguistics", "DELE Certified Examiner"],
    rating: 5.0,
    reviews: [
      { studentName: "Frank", comment: "Best language tutor I've ever had. So much fun!", rating: 5 },
      { studentName: "Grace", comment: "I feel so much more confident speaking Spanish now.", rating: 5 },
    ],
    imageId: "tutor-3",
  },
  {
    id: "4",
    name: "David Chen",
    headline: "MIT Graduate specializing in Computer Science and Programming.",
    subjects: ["Computer Science", "Python", "JavaScript", "Web Development"],
    bio: "I'm a software engineer with a passion for teaching. I can help you with anything from introductory programming concepts to advanced algorithms and data structures. I focus on hands-on projects to build practical skills.",
    qualifications: ["BS in Computer Science from MIT", "Senior Software Engineer", "Coding Bootcamp Instructor"],
    rating: 4.9,
    reviews: [
      { studentName: "Heidi", comment: "David is a coding genius and a great teacher.", rating: 5 },
      { studentName: "Ivan", comment: "Helped me build my first web app!", rating: 5 },
    ],
    imageId: "tutor-4",
  },
  {
    id: "5",
    name: "Dr. Olivia Bennett",
    headline: "Biology and Chemistry expert for high school and pre-med students.",
    subjects: ["Biology", "Chemistry", "Organic Chemistry"],
    bio: "As a former research scientist, I have a deep understanding of the life sciences. I excel at breaking down complex topics in biology and chemistry, preparing students for exams like the MCAT, and fostering a deep appreciation for the scientific world.",
    qualifications: ["PhD in Molecular Biology", "Postdoctoral Research Fellow", "15+ years of lab experience"],
    rating: 4.8,
    reviews: [
      { studentName: "Judy", comment: "Made Organic Chemistry manageable, which is a miracle!", rating: 5 },
      { studentName: "Mallory", comment: "Dr. Bennett is incredibly smart and supportive.", rating: 5 },
    ],
    imageId: "tutor-5",
  },
  {
    id: "6",
    name: "Samuel Jones",
    headline: "History and Social Studies tutor who makes the past come alive.",
    subjects: ["History", "Government", "Social Studies"],
    bio: "History is a story waiting to be told. I use primary sources, engaging narratives, and critical analysis to help students understand the past and its impact on the present. My goal is to make history more than just dates and names.",
    qualifications: ["MA in History", "High School History Teacher", "Museum Curator Volunteer"],
    rating: 4.7,
    reviews: [
      { studentName: "Oscar", comment: "History is now my favorite subject.", rating: 5 },
      { studentName: "Peggy", comment: "Very engaging and makes learning fun.", rating: 4.5 },
    ],
    imageId: "tutor-6",
  },
];

export const getTutorById = (id: string | number) => {
  return tutors.find((tutor) => tutor.id === String(id));
};
