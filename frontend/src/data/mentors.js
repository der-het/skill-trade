// const mentors = [
//   {
//     id: 1,
//     name: "Sarah Jenkins",
//     city: "San Francisco",
//     level: "Expert Mentor",
//     match: 98,
//     rating: 4.9,
//     students: "1.8K",
//     teaching: ["React", "Figma", "JavaScript"],
//     learning: ["Piano"],
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900",
//   },

//   {
//     id: 2,
//     name: "Michael Brown",
//     city: "New York",
//     level: "Senior Developer",
//     match: 96,
//     rating: 4.8,
//     students: "2.3K",
//     teaching: ["Python", "AWS", "Docker"],
//     learning: ["UI Design"],
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
//   },

//   {
//     id: 3,
//     name: "Emma Wilson",
//     city: "London",
//     level: "UI/UX Expert",
//     match: 95,
//     rating: 5.0,
//     students: "950",
//     teaching: ["Figma", "Adobe XD"],
//     learning: ["React"],
//     image:
//       "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900",
//   },

//   {
//     id: 4,
//     name: "David Lee",
//     city: "Toronto",
//     level: "Backend Mentor",
//     match: 94,
//     rating: 4.7,
//     students: "1.1K",
//     teaching: ["NodeJS", "MongoDB", "Express"],
//     learning: ["Flutter"],
//     image:
//       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
//   },

//   {
//     id: 5,
//     name: "Sophia Miller",
//     city: "Sydney",
//     level: "AI Engineer",
//     match: 93,
//     rating: 4.9,
//     students: "3.1K",
//     teaching: ["Machine Learning", "Python"],
//     learning: ["Cloud"],
//     image:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900",
//   },

//   {
//     id: 6,
//     name: "James Carter",
//     city: "Chicago",
//     level: "Full Stack Mentor",
//     match: 97,
//     rating: 4.9,
//     students: "2.0K",
//     teaching: ["React", "NodeJS", "MongoDB"],
//     learning: ["AI"],
//     image:
//       "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=900",
//   },

//   {
//     id: 7,
//     name: "Olivia Harris",
//     city: "Paris",
//     level: "Frontend Developer",
//     match: 95,
//     rating: 4.8,
//     students: "1.4K",
//     teaching: ["Vue", "JavaScript", "CSS"],
//     learning: ["Next.js"],
//     image:
//       "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900",
//   },

//   {
//     id: 8,
//     name: "Daniel White",
//     city: "Berlin",
//     level: "DevOps Engineer",
//     match: 94,
//     rating: 4.8,
//     students: "1.7K",
//     teaching: ["Docker", "Kubernetes", "AWS"],
//     learning: ["Rust"],
//     image:
//       "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=900",
//   },

//   {
//     id: 9,
//     name: "Ava Thompson",
//     city: "Singapore",
//     level: "Cloud Architect",
//     match: 96,
//     rating: 5.0,
//     students: "2.8K",
//     teaching: ["AWS", "Azure", "Terraform"],
//     learning: ["Cyber Security"],
//     image:
//       "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900",
//   },

//   {
//     id: 10,
//     name: "William Scott",
//     city: "Seattle",
//     level: "Python Mentor",
//     match: 92,
//     rating: 4.7,
//     students: "1.3K",
//     teaching: ["Python", "Flask", "Django"],
//     learning: ["Go"],
//     image:
//       "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=900",
//   },

//   {
//     id: 11,
//     name: "Mia Anderson",
//     city: "Amsterdam",
//     level: "Data Scientist",
//     match: 98,
//     rating: 5.0,
//     students: "2.9K",
//     teaching: ["Python", "Pandas", "Machine Learning"],
//     learning: ["React"],
//     image:
//       "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
//   },

//   {
//     id: 12,
//     name: "Benjamin Hall",
//     city: "Tokyo",
//     level: "Java Expert",
//     match: 91,
//     rating: 4.6,
//     students: "850",
//     teaching: ["Java", "Spring Boot"],
//     learning: ["AWS"],
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
//   },

//   {
//     id: 13,
//     name: "Charlotte Young",
//     city: "Dubai",
//     level: "UI Designer",
//     match: 94,
//     rating: 4.8,
//     students: "1.6K",
//     teaching: ["Figma", "Photoshop"],
//     learning: ["Three.js"],
//     image:
//       "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=900",
//   },

//   {
//     id: 14,
//     name: "Lucas Green",
//     city: "Madrid",
//     level: "Flutter Mentor",
//     match: 95,
//     rating: 4.9,
//     students: "1.2K",
//     teaching: ["Flutter", "Firebase"],
//     learning: ["Swift"],
//     image:
//       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
//   },

//   {
//     id: 15,
//     name: "Amelia King",
//     city: "Melbourne",
//     level: "Product Designer",
//     match: 93,
//     rating: 4.8,
//     students: "1.9K",
//     teaching: ["UX", "Wireframing"],
//     learning: ["React"],
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900",
//   },

//   {
//     id: 16,
//     name: "Henry Walker",
//     city: "Boston",
//     level: "Cyber Security",
//     match: 96,
//     rating: 4.9,
//     students: "2.5K",
//     teaching: ["Ethical Hacking", "Linux"],
//     learning: ["AI"],
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
//   },

//   {
//     id: 17,
//     name: "Grace Turner",
//     city: "Rome",
//     level: "React Mentor",
//     match: 97,
//     rating: 5.0,
//     students: "3.0K",
//     teaching: ["React", "Next.js"],
//     learning: ["DevOps"],
//     image:
//       "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900",
//   },

//   {
//     id: 18,
//     name: "Alexander Adams",
//     city: "Dublin",
//     level: "Backend Engineer",
//     match: 92,
//     rating: 4.7,
//     students: "1.5K",
//     teaching: ["Express", "PostgreSQL"],
//     learning: ["Flutter"],
//     image:
//       "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=900",
//   },

//   {
//     id: 19,
//     name: "Ella Nelson",
//     city: "Zurich",
//     level: "AI Mentor",
//     match: 98,
//     rating: 5.0,
//     students: "3.8K",
//     teaching: ["Deep Learning", "TensorFlow"],
//     learning: ["Blockchain"],
//     image:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900",
//   },

//   {
//     id: 20,
//     name: "Jack Mitchell",
//     city: "Los Angeles",
//     level: "Android Developer",
//     match: 90,
//     rating: 4.6,
//     students: "900",
//     teaching: ["Kotlin", "Android"],
//     learning: ["React Native"],
//     image:
//       "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=900",
//   },

//   {
//     id: 21,
//     name: "Lily Evans",
//     city: "Mumbai",
//     level: "Web Designer",
//     match: 95,
//     rating: 4.8,
//     students: "2.2K",
//     teaching: ["HTML", "CSS", "Bootstrap"],
//     learning: ["Angular"],
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900",
//   },

//   {
//     id: 22,
//     name: "Ethan Parker",
//     city: "Bangalore",
//     level: "MERN Expert",
//     match: 97,
//     rating: 4.9,
//     students: "2.7K",
//     teaching: ["MongoDB", "Express", "React", "NodeJS"],
//     learning: ["Machine Learning"],
//     image:
//       "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
//   },

//   {
//     id: 23,
//     name: "Harper Collins",
//     city: "Delhi",
//     level: "JavaScript Mentor",
//     match: 94,
//     rating: 4.8,
//     students: "1.1K",
//     teaching: ["JavaScript", "TypeScript"],
//     learning: ["Go"],
//     image:
//       "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
//   },

//   {
//     id: 24,
//     name: "Logan Cooper",
//     city: "Austin",
//     level: "Software Engineer",
//     match: 96,
//     rating: 4.9,
//     students: "2.4K",
//     teaching: ["C++", "Algorithms"],
//     learning: ["Cloud"],
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
//   },

//   {
//     id: 25,
//     name: "Zoe Bennett",
//     city: "Cape Town",
//     level: "Blockchain Mentor",
//     match: 93,
//     rating: 4.8,
//     students: "1.3K",
//     teaching: ["Solidity", "Web3"],
//     learning: ["AI"],
//     image:
//       "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900",
//   },
// ];

// export default mentors;
