const questions = [
  {
    id: 1,
    question: "What is the capital city of Nepal?",
    options: ["Pokhara", "Kathmandu", "Biratnagar", "Lalitpur"],
    answer: "Kathmandu",
    category: "🇳🇵 Nepal"
  },
  {
    id: 2,
    question: "Which mountain is the tallest in the world?",
    options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
    answer: "Mount Everest",
    category: "🌏 Geography"
  },
  {
    id: 3,
    question: "What does 'HTML' stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTransfer Markup Logic",
      "HyperText Managing Links"
    ],
    answer: "HyperText Markup Language",
    category: "💻 Tech"
  },
  {
    id: 4,
    question: "Which movie won the first Academy Award for Best Picture?",
    options: ["Sunrise", "Wings", "The Jazz Singer", "Chang"],
    answer: "Wings",
    category: "🎬 Movies"
  },
  {
    id: 5,
    question: "In JavaScript, which method converts JSON to an object?",
    options: ["JSON.parse()", "JSON.convert()", "JSON.stringify()", "JSON.object()"],
    answer: "JSON.parse()",
    category: "💻 Tech"
  },
  {
    id: 6,
    question: "Nepal shares its border with how many countries?",
    options: ["1", "2", "3", "4"],
    answer: "2",
    category: "🇳🇵 Nepal"
  },
  {
    id: 7,
    question: "What does 'CSS' stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Syntax",
      "Cascading System Styles"
    ],
    answer: "Cascading Style Sheets",
    category: "💻 Tech"
  },
  {
    id: 8,
    question: "Which Nepali city is called the 'City of Lakes'?",
    options: ["Kathmandu", "Chitwan", "Pokhara", "Bhaktapur"],
    answer: "Pokhara",
    category: "🇳🇵 Nepal"
  },
  {
    id: 9,
    question: "In which movie does the character 'Forrest Gump' appear?",
    options: ["Cast Away", "The Green Mile", "Forrest Gump", "Big"],
    answer: "Forrest Gump",
    category: "🎬 Movies"
  },
  {
    id: 10,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: "Mars",
    category: "🚀 Science"
  },
  {
    id: 11,
    question: "What is the national flower of Nepal?",
    options: ["Lotus", "Rhododendron", "Sunflower", "Marigold"],
    answer: "Rhododendron",
    category: "🇳🇵 Nepal"
  },
  {
    id: 12,
    question: "Which company created React?",
    options: ["Google", "Microsoft", "Facebook", "Twitter"],
    answer: "Facebook",
    category: "💻 Tech"
  },
  {
    id: 13,
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6",
    category: "🔢 Math"
  },
  {
    id: 14,
    question: "Which movie features the quote 'I'll be back'?",
    options: ["RoboCop", "Die Hard", "The Terminator", "Predator"],
    answer: "The Terminator",
    category: "🎬 Movies"
  },
  {
    id: 15,
    question: "What does 'RAM' stand for?",
    options: [
      "Random Access Memory",
      "Read Access Module",
      "Run Active Memory",
      "Random Active Module"
    ],
    answer: "Random Access Memory",
    category: "💻 Tech"
  },
  {
    id: 16,
    question: "Which is the longest river in Nepal?",
    options: ["Koshi", "Gandaki", "Karnali", "Bagmati"],
    answer: "Karnali",
    category: "🇳🇵 Nepal"
  },
  {
    id: 17,
    question: "What is the chemical symbol for Gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: "Au",
    category: "🔬 Science"
  },
  {
    id: 18,
    question: "Which programming language is known as the 'language of the web'?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript",
    category: "💻 Tech"
  },
  {
    id: 19,
    question: "Who directed the movie 'Inception'?",
    options: ["Steven Spielberg", "Christopher Nolan", "James Cameron", "Ridley Scott"],
    answer: "Christopher Nolan",
    category: "🎬 Movies"
  },
  {
    id: 20,
    question: "What is the smallest planet in our solar system?",
    options: ["Mars", "Venus", "Mercury", "Pluto"],
    answer: "Mercury",
    category: "🚀 Science"
  },
  {
    id: 21,
    question: "In which year did Nepal become a federal democratic republic?",
    options: ["2005", "2006", "2008", "2010"],
    answer: "2008",
    category: "🇳🇵 Nepal"
  },
  {
    id: 22,
    question: "What does 'CPU' stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Core Processing Unit"
    ],
    answer: "Central Processing Unit",
    category: "💻 Tech"
  },
  {
    id: 23,
    question: "Which movie has the famous line 'To infinity and beyond!'?",
    options: ["Shrek", "Finding Nemo", "Toy Story", "The Lion King"],
    answer: "Toy Story",
    category: "🎬 Movies"
  },
  {
    id: 24,
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: "206",
    category: "🔬 Science"
  },
  {
    id: 25,
    question: "What is the currency of Nepal?",
    options: ["Rupee", "Taka", "Dollar", "Yen"],
    answer: "Rupee",
    category: "🇳🇵 Nepal"
  },
  {
    id: 26,
    question: "Which version control system is most widely used by developers?",
    options: ["SVN", "Mercurial", "Git", "CVS"],
    answer: "Git",
    category: "💻 Tech"
  },
  {
    id: 27,
    question: "In which country was the game of chess invented?",
    options: ["China", "Persia", "India", "Egypt"],
    answer: "India",
    category: "🌏 Geography"
  },
  {
    id: 28,
    question: "Which movie features a character named 'Jack Sparrow'?",
    options: ["Treasure Island", "Pirates of the Caribbean", "Master and Commander", "Waterworld"],
    answer: "Pirates of the Caribbean",
    category: "🎬 Movies"
  },
  {
    id: 29,
    question: "What is the national animal of Nepal?",
    options: ["Tiger", "Snow Leopard", "Elephant", "Cow"],
    answer: "Cow",
    category: "🇳🇵 Nepal"
  },
  {
    id: 30,
    question: "Which data structure works on the principle of 'Last In First Out'?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack",
    category: "💻 Tech"
  },
  {
    id: 31,
    question: "Which company developed the Android operating system?",
    options: ["Apple", "Microsoft", "Google", "IBM"],
    answer: "Google",
    category: "💻 Tech"
  },
  {
    id: 32,
    question: "Who directed the movie Titanic?",
    options: ["Steven Spielberg", "Christopher Nolan", "James Cameron", "Martin Scorsese"],
    answer: "James Cameron",
    category: "🎬 Movies"
  },
  {
    id: 33,
    question: "What gas do plants absorb from the atmosphere during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: "Carbon Dioxide",
    category: "🔬 Science"
  },
  {
    id: 34,
    question: "What does 'AI' stand for in technology?",
    options: ["Automated Internet", "Artificial Intelligence", "Advanced Information", "Automatic Input"],
    answer: "Artificial Intelligence",
    category: "💻 Tech"
  },
  {
    id: 35,
    question: "Which actor played Iron Man in Avengers: Endgame?",
    options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
    answer: "Robert Downey Jr.",
    category: "🎬 Movies"
  },
  {
    id: 36,
    question: "Which movie features the song 'Let It Go'?",
    options: ["Moana", "Frozen", "Coco", "Encanto"],
    answer: "Frozen",
    category: "🎬 Movies"
  }
];

export default questions;