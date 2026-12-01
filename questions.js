/* ==========================================================================
   QuizCraft - Question bank
   100 questions, each with exactly 4 options and 1 correct answer.
   `answer` is the 0-based index of the correct option in `options`.
   ========================================================================== */

const QUIZ_QUESTIONS = [
  /* ---------------- Science & Nature (1 - 25) ---------------- */
  {
    id: 1,
    category: "Science",
    question: "The driver of a vehicle shall not take U-turn...",
    options: ["In a road where there is no traffic restrictions", "In a busy road", "When there are vehicles passing through the left", ""],
    answer: 1
  },
  {
    id: 2,
    category: "Science",
    question: "This sign represents",
    options: ["Give way", "Hospital ahead", "Trafficisland ahead", "One way sign"],
    answer: 0
    
  },
  {
    id: 3,
    category: "Science",
    question: "This sign represents",
    options: ["No entry sign", "One way sign", "No Entry for cars and motor cycles sign", "Road closed sign"],
    answer: 0
  },
  {
    id: 4,
    category: "Science",
    question: "This sign represents",
    options: ["No entry sign", "NO vehicles in both direction sign", "One-way traffic sign", "None of the above"],
    answer: 2
  },
  {
    id: 5,
    category: "Science",
    question: "This sign represents",
    options: ["Horn prohibited", "Compulsory sound horn", "May sound horn", "None of the above"],
    answer: 0
  },
  {
    id: 6,
    category: "Science",
    question: "This sign represents",
    options: ["Bullock cart prohibited", "Cycle prohibited", "All vehicles prohibited", "No entry"],
    answer: 0
  },
  {
    id: 7,
    category: "Science",
    question: "This sign represents",
    options: ["U-Turn Prohibited sign", "Right turn prohibited sign", "Overtaking through left prohibited sign", "Right turn sign"],
    answer: 1
  },
  {
    id: 8,
    category: "Science",
    question: "This sign represents",
    options: ["Overtaking prohibited  through the left side", "Turn left ", "Left turn prohibited", "None of the above"],
    answer: 2
  },
  {
    id: 9,
    category: "Science",
    question: "This sign represents",
    options: ["Right turn prohibited", "Sharp curve to the right", "U-Turn Prohibited", "Right hand curve"],
    answer: 2
  },
  {
    id: 10,
    category: "Science",
    question: "This sign represents",
    options: ["Speed limit 2 km/h", "No entry for vehicles having more than 2 meters width", "No entry for vehicles having more than 2 meters height", "No entry for vehicles having more than 2 meters radius"],
    answer: 1
  },
  {
    id: 11,
    category: "Science",
    question: "This sign represents",
    options: ["Entry only for vehicles with height above 3.5 meters", "Entry only for vehicles with width above 3.5 meters", "Entry for vehicles having height not exceeding 3.5 meters", "Entry for vehicles having height exceeding 3.5 meters"],
    answer: 2
  },
  {
    id: 12,
    category: "Science",
    question: "This sign represents",
    options: ["Drive the vehicle not exceeding 50 km/hr", "Drive the vehicle at 50 km/hr", "Drive the vehicle exceeding 50 km/hr", "School zone sign"],
    answer: 0
  },
  {
    id: 13,
    category: "Science",
    question: "This sign represents",
    options: ["End of restriction", "Do not stop", "No parking", "No stopping"],
    answer: 2
  },
  {
    id: 14,
    category: "Science",
    question: "This sign represents",
    options: ["Bus Stop", "Bus way", "Mandatory bus track", "Bus parking"],
    answer: 0
  },
  {
    id: 15,
    category: "Science",
    question: "This sign represents",
    options: ["Keep left", "There is no road to the left", "Compulsory turn left", "Left turn"],
    answer: 2
  },
  {
    id: 16,
    category: "Science",
    question: "This sign represents",
    options: ["Compulsory one way", "Compulsory straight ahead", "No side roads", "Unit directional traffic"],
    answer: 1
  },
  {
    id: 17,
    category: "Science",
    question: "This sign represents",
    options: ["Road to the right in front", "There are roads ahead and to the right", "Compulsory go ahead or turn to right", "Right hand curve in straight road"],
    answer: 2
  },
  {
    id: 18,
    category: "Science",
    question: "This sign represents",
    options: ["Compulsory ahead or turn right", "Left hand curve in straight road", "Side road ahead", "Compulsory ahead or turn left"],
    answer: 3
  },
  {
    id: 19,
    category: "Science",
    question: "This sign represents",
    options: ["Road closed", "No parking", "End of speed restriction", "No entry"],
    answer: 2
  },
  {
    id: 20,
    category: "Science",
    question: "This sign represents",
    options: ["Entry through right side prohibited", "Entry through left side prohibited", "No entry", "Overtaking prohibited"],
    answer: 3
  },
  {
    id: 21,
    category: "Science",
    question: "This sign represents",
    options: ["No entry", "One way traffic", "No entry for both side vehicles", "Overtaking prohibited"],
    answer: 1
  },
  {
    id: 22,
    category: "Science",
    question: "This sign represents",
    options: ["Turn right ahead", "Right hairpin bend", "Keep right", "Right hand curve"],
    answer: 3
  },
  {
    id: 23,
    category: "Science",
    question: "This sign represents",
    options: ["Left hand curve", "Left ascent", "Keep left", "Turn left ahead"],
    answer: 0
  },
  {
    id: 24,
    category: "Science",
    question: "This sign represents",
    options: ["Right hairpin bend", "Right turn ahead", "Right descent", "Right hand curve"],
    answer: 0
  },
  {
    id: 25,
    category: "Science",
    question: "This sign represents",
    options: ["Left hand curve", "Turn left ahead", "Left hairpin bend", "Keep left"],
    answer: 2
  },

  /* ---------------- History (26 - 45) ---------------- */
  {
    id: 26,
    category: "History",
    question: "This sign represents",
    options: ["Left descent", "Left reverse bend", "Left hairpin bend", "Left hand curve"],
    answer: 1
  },
  {
    id: 27,
    category: "History",
    question: "This sign represents",
    options: ["Right reverse bend", "Right hairpin bend", "Turn right and go ahead", "Right hand curve"],
    answer: 1
  },
  {
    id: 28,
    category: "History",
    question: "This sign represents",
    options: ["Steep ascent", "Steep descent", "Hill climbing", "Towing vehicle"],
    answer: 0
  },
  {
    id: 29,
    category: "History",
    question: "This sign represents",
    options: ["Steep ascent", "Towing vehicle", "Slippery road", "Steep descent"],
    answer: 3
  },
  {
    id: 30,
    category: "History",
    question: "This sign represents",
    options: ["Vladimir Lenin", "Karl Marx", "Joseph Stalin", "Leon Trotsky"],
    answer: 1
  },
  {
    id: 31,
    category: "History",
    question: "This sign represents",
    options: ["Berlin Wall falling", "In which year did the Berlin Wall fall?", "1985", "1987", "1989", "1991"],
    answer: 2
  },
  {
    id: 32,
    category: "History",
    question: "This sign represents",
    options: ["Lusitania", "Britannic", "Mayflower", "Titanic"],
    answer: 3
  },
  {
    id: 33,
    category: "History",
    question: "This sign represents",
    options: ["Who was the first person to walk on the Moon?", "Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    answer: 1
  },
  {
    id: 34,
    category: "History",
    question: "This sign represents",
    options: ["The Renaissance began in which country?", "France", "Italy", "England", "Spain"],
    answer: 1
  },
  {
    id: 35,
    category: "History",
    question: "This sign represents",
    options: ["Julius Caesar was a leader of which empire?", "Ottoman", "Persian", "Roman", "Byzantine"],
    answer: 2
  },
  {
    id: 36,
    category: "History",
    question: "This sign represents",
    options: ["1930", "1942", "1945", "1947"],
    answer: 3
  },
  {
    id: 37,
    category: "History",
    question: "This sign represents",
    options: ["Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama", "Amerigo Vespucci"],
    answer: 0
  },
  {
    id: 38,
    category: "History",
    question: "This sign represents",
    options: ["1776", "1789", "1804", "1815"],
    answer: 1
  },
  {
    id: 39,
    category: "History",
    question: "This sign represents",
    options: ["Elizabeth I", "Anne", "Victoria", "Mary II"],
    answer: 2
  },
  {
    id: 40,
    category: "History",
    question: "This sign represents",
    options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Bhagat Singh", "Mahatma Gandhi"],
    answer: 3
  },
  {
    id: 41,
    category: "History",
    question: "This sign represents",
    options: ["In which year did the First World War begin?", "1914", "1916", "1918", "1920"],
    answer: 1
  },
  {
    id: 42,
    category: "History",
    question: "This sign represents",
    options: ["Which city was divided by a wall from 1961 to 1989?", "Vienna", "Berlin", "Prague", "Warsaw"],
    answer: 1
  },
  {
    id: 43,
    category: "History",
    question: "This sign represents",
    options: ["Who was the first emperor of a unified China?", "Kublai Khan", "Sun Yat-sen", "Qin Shi Huang", "Emperor Wu"],
    answer: 2
  },
  {
    id: 44,
    category: "History",
    question: "This sign represents",
    options: ["In which year was the Magna Carta sealed?", "1066", "1189", "1305", "1215"],
    answer: 3
  },
  {
    id: 45,
    category: "History",
    question: "This sign represents",
    options: ["Which country was the first to grant women the right to vote nationally, in 1893?", "New Zealand", "Australia", "Finland", "Norway"],
    answer: 0
  },

  /* ---------------- Geography (46 - 65) ---------------- */
  {
    id: 46,
    category: "Geography",
    question: "This sign represents",
    options: ["What is the largest ocean on Earth?", "Atlantic", "Pacific", "Indian", "Arctic"],
    answer: 1
  },
  {
    id: 47,
    category: "Geography",
    question: "This sign represents",
    options: ["What is the capital city of Japan?", "Osaka", "Kyoto", "Tokyo", "Nagoya"],
    answer: 2
  },
  {
    id: 48,
    category: "Geography",
    question: "This sign represents",
    options: ["Which is the longest river in the world?", "Amazon", "Yangtze", "Mississippi", "Nile"],
    answer: 3
  },
  {
    id: 49,
    category: "Geography",
    question: "This sign represents",
    options: ["Which is the largest hot desert in the world?", "Sahara", "Gobi", "Kalahari", "Arabian"],
    answer: 0
  },
  {
    id: 50,
    category: "Geography",
    question: "This sign represents",
    options: ["Mount Everest lies in which mountain range?", "Andes", "Himalayas", "Alps", "Rockies"],
    answer: 1
  },
  {
    id: 51,
    category: "Geography",
    question: "This sign represents",
    options: ["The Amazon rainforest lies mostly in which country?", "Peru", "Colombia", "Brazil", "Venezuela"],
    answer: 2
  },
  {
    id: 52,
    category: "Geography",
    question: "This sign represents",
    options: ["Which is the smallest country in the world by area?", "Monaco", "Nauru", "San Marino", "Vatican City"],
    answer: 3
  },
  {
    id: 53,
    category: "Geography",
    question: "This sign represents",
    options: ["What is the capital city of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"],
    answer: 0
  },
  {
    id: 54,
    category: "Geography",
    question: "This sign represents",
    options: ["Which country is called the Land of the Rising Sun?", "China", "Japan", "Thailand", "South Korea"],
    answer: 1
  },
  {
    id: 55,
    category: "Geography",
    question: "This sign represents",
    options: ["Which is the longest continental mountain range in the world?", "Himalayas", "Rockies", "Andes", "Alps"],
    answer: 2
  },
  {
    id: 56,
    category: "Geography",
    question: "This sign represents",
    options: ["Which sea lies between Europe and Africa?", "Red Sea", "Black Sea", "Caspian Sea", "Mediterranean Sea"],
    answer: 3
  },
  {
    id: 57,
    category: "Geography",
    question: "This sign represents",
    options: ["Which country has the largest land area in the world?", "Russia", "Canada", "China", "United States"],
    answer: 0
  },
  {
    id: 58,
    category: "Geography",
    question: "This sign represents",
    options: ["What is the capital city of Canada?", "Toronto", "Ottawa", "Vancouver", "Montreal"],
    answer: 1
  },
  {
    id: 59,
    category: "Geography",
    question: "Which river flows through Paris?",
    options: ["Thames", "Rhine", "Seine", "Loire"],
    answer: 2
  },
  {
    id: 60,
    category: "Geography",
    question: "Which strait separates Asia from North America?",
    options: ["Strait of Gibraltar", "Strait of Malacca", "Strait of Hormuz", "Bering Strait"],
    answer: 3
  },
  {
    id: 61,
    category: "Geography",
    question: "Which lake is the largest freshwater lake in the world by surface area?",
    options: ["Lake Superior", "Lake Victoria", "Lake Baikal", "Lake Michigan"],
    answer: 0
  },
  {
    id: 62,
    category: "Geography",
    question: "What is the capital city of Brazil?",
    options: ["Rio de Janeiro", "Brasilia", "Sao Paulo", "Salvador"],
    answer: 1
  },
  {
    id: 63,
    category: "Geography",
    question: "The Great Barrier Reef lies off the coast of which country?",
    options: ["Indonesia", "Philippines", "Australia", "Fiji"],
    answer: 2
  },
  {
    id: 64,
    category: "Geography",
    question: "Which is the highest uninterrupted waterfall in the world?",
    options: ["Niagara Falls", "Victoria Falls", "Iguazu Falls", "Angel Falls"],
    answer: 3
  },
  {
    id: 65,
    category: "Geography",
    question: "Which European country is shaped like a boot?",
    options: ["Italy", "Greece", "Portugal", "Croatia"],
    answer: 0
  },

  /* ---------------- Technology (66 - 80) ---------------- */
  {
    id: 66,
    category: "Technology",
    question: "What does CPU stand for?",
    options: ["Central Print Unit", "Central Processing Unit", "Computer Power Unit", "Core Program Utility"],
    answer: 1
  },
  {
    id: 67,
    category: "Technology",
    question: "What does HTML stand for?",
    options: ["Hyperlink Text Machine Language", "Home Tool Markup Language", "HyperText Markup Language", "High Text Meta Language"],
    answer: 2
  },
  {
    id: 68,
    category: "Technology",
    question: "Which company developed the Windows operating system?",
    options: ["Apple", "IBM", "Google", "Microsoft"],
    answer: 3
  },
  {
    id: 69,
    category: "Technology",
    question: "What does WWW stand for?",
    options: ["World Wide Web", "Wide Web World", "Web Wide World", "World Web Wire"],
    answer: 0
  },
  {
    id: 70,
    category: "Technology",
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "SQL", "Python"],
    answer: 1
  },
  {
    id: 71,
    category: "Technology",
    question: "Which of these is a programming language, not a markup language?",
    options: ["CSS", "HTML", "XML", "JavaScript"],
    answer: 3
  },
  {
    id: 72,
    category: "Technology",
    question: "How many bits are there in one byte?",
    options: ["4", "16", "8", "32"],
    answer: 2
  },
  {
    id: 73,
    category: "Technology",
    question: "What does USB stand for?",
    options: ["Unified Serial Board", "Universal System Bus", "User Serial Bridge", "Universal Serial Bus"],
    answer: 3
  },
  {
    id: 74,
    category: "Technology",
    question: "Who co-founded Apple with Steve Jobs?",
    options: ["Steve Wozniak", "Bill Gates", "Paul Allen", "Jack Dorsey"],
    answer: 0
  },
  {
    id: 75,
    category: "Technology",
    question: "Which protocol adds encryption to web traffic?",
    options: ["FTP", "HTTPS", "HTTP", "SMTP"],
    answer: 1
  },
  {
    id: 76,
    category: "Technology",
    question: "In binary, what decimal value does 1010 represent?",
    options: ["8", "12", "10", "5"],
    answer: 2
  },
  {
    id: 77,
    category: "Technology",
    question: "What does RAM stand for?",
    options: ["Rapid Access Module", "Read Access Memory", "Runtime Active Memory", "Random Access Memory"],
    answer: 3
  },
  {
    id: 78,
    category: "Technology",
    question: "Which company leads development of the Android operating system?",
    options: ["Google", "Samsung", "Nokia", "Sony"],
    answer: 0
  },
  {
    id: 79,
    category: "Technology",
    question: "In which year was the first iPhone released?",
    options: ["2005", "2007", "2009", "2011"],
    answer: 1
  },
  {
    id: 80,
    category: "Technology",
    question: "What does DNS stand for in networking?",
    options: ["Data Network Service", "Digital Node System", "Domain Name System", "Direct Name Server"],
    answer: 2
  },

  /* ---------------- General Knowledge (81 - 100) ---------------- */
  {
    id: 81,
    category: "General Knowledge",
    question: "How many players from one team are on a football (soccer) pitch?",
    options: ["11", "10", "9", "12"],
    answer: 0
  },
  {
    id: 82,
    category: "General Knowledge",
    question: "Who painted the Mona Lisa?",
    options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Vincent van Gogh"],
    answer: 1
  },
  {
    id: 83,
    category: "General Knowledge",
    question: "How many strings does a standard guitar have?",
    options: ["4", "8", "6", "12"],
    answer: 2
  },
  {
    id: 84,
    category: "General Knowledge",
    question: "Which sport is played at the Wimbledon championships?",
    options: ["Cricket", "Badminton", "Squash", "Tennis"],
    answer: 3
  },
  {
    id: 85,
    category: "General Knowledge",
    question: "Who wrote the play Romeo and Juliet?",
    options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "John Keats"],
    answer: 0
  },
  {
    id: 86,
    category: "General Knowledge",
    question: "How many colours are traditionally said to be in a rainbow?",
    options: ["5", "7", "6", "9"],
    answer: 1
  },
  {
    id: 87,
    category: "General Knowledge",
    question: "Which is the largest mammal on Earth?",
    options: ["African elephant", "Giraffe", "Blue whale", "Hippopotamus"],
    answer: 2
  },
  {
    id: 88,
    category: "General Knowledge",
    question: "How many days are there in a leap year?",
    options: ["364", "365", "367", "366"],
    answer: 3
  },
  {
    id: 89,
    category: "General Knowledge",
    question: "What is the currency of Japan?",
    options: ["Yen", "Won", "Yuan", "Ringgit"],
    answer: 0
  },
  {
    id: 90,
    category: "General Knowledge",
    question: "Which sport is played with a shuttlecock?",
    options: ["Table tennis", "Badminton", "Lawn tennis", "Squash"],
    answer: 1
  },
  {
    id: 91,
    category: "General Knowledge",
    question: "Who composed the set of violin concertos known as The Four Seasons?",
    options: ["Mozart", "Bach", "Vivaldi", "Beethoven"],
    answer: 2
  },
  {
    id: 92,
    category: "General Knowledge",
    question: "How many sides does a hexagon have?",
    options: ["Five", "Seven", "Eight", "Six"],
    answer: 3
  },
  {
    id: 93,
    category: "General Knowledge",
    question: "The pommel horse is an apparatus in which sport?",
    options: ["Gymnastics", "Equestrian", "Athletics", "Wrestling"],
    answer: 0
  },
  {
    id: 94,
    category: "General Knowledge",
    question: "Which instrument has 88 keys in its standard form?",
    options: ["Organ", "Piano", "Accordion", "Harpsichord"],
    answer: 1
  },
  {
    id: 95,
    category: "General Knowledge",
    question: "Which sport is regarded as Japan's traditional national sport?",
    options: ["Judo", "Karate", "Sumo wrestling", "Kendo"],
    answer: 2
  },
  {
    id: 96,
    category: "General Knowledge",
    question: "How many continents are there on Earth?",
    options: ["5", "6", "8", "7"],
    answer: 3
  },
  {
    id: 97,
    category: "General Knowledge",
    question: "Which painter famously cut off part of his own ear?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Salvador Dali"],
    answer: 0
  },
  {
    id: 98,
    category: "General Knowledge",
    question: "In chess, which piece moves only diagonally?",
    options: ["Rook", "Bishop", "Knight", "King"],
    answer: 1
  },
  {
    id: 99,
    category: "General Knowledge",
    question: "How many rings are there on the Olympic flag?",
    options: ["4", "6", "5", "7"],
    answer: 2
  },
  {
    id: 100,
    category: "General Knowledge",
    question: "What is the smallest prime number?",
    options: ["0", "1", "3", "2"],
    answer: 3
  }
];
