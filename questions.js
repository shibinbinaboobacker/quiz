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
    options: ["Narrow road ahead", "Tunnel entry", "Roads on both sides ahead", "Narrow bridge ahead"],
    answer: 0
  },
  {
    id: 31,
    category: "History",
    question: "This sign represents",
    options: ["Narrow road ahead", "Y-Intersection", "Road widens ahead", "Roads on both sides in front"],
    answer: 2
  },
  {
    id: 32,
    category: "History",
    question: "This sign represents",
    options: ["Falling rocks", "Slippery road", "Dip on road", "Loose gravel"],
    answer: 3
  },
  {
    id: 33,
    category: "History",
    question: "This sign represents",
    options: ["Cycle track", "Cycle crossing prohibited", "Cycle crossing", "Motorcycle track"],
    answer: 0
  },
  {
    id: 34,
    category: "History",
    question: "This sign represents",
    options: ["Cattle prohibited", "Possibility of cattle on road", "Vehicles carrying cattle prohibited", "Vehicles carrying cattle allowed"],
    answer: 1
  },
  {
    id: 35,
    category: "History",
    question: "This sign represents",
    options: ["School ahead", "Pedestrians crossing", "Footpath for school children", "School children crossing"],
    answer: 0
  },
  {
    id: 36,
    category: "History",
    question: "This sign represents",
    options: ["Bridge ahead", "Ferry", "Airport ahead", "Ship port ahead"],
    answer: 1
  },
  {
    id: 37,
    category: "History",
    question: "This sign represents",
    options: ["Barrier ahead", "Railway crossing ahead", "Weighbridge ahead", "Ferry"],
    answer: 0
  },
  {
    id: 38,
    category: "History",
    question: "This sign represents",
    options: ["Drainage in middle", "Bridge ahead", "Gap in median", "U-turn"],
    answer: 2
  },
  {
    id: 39,
    category: "History",
    question: "This sign represents",
    options: ["No parking I", "Cross road", "Road ends", "No entry"],
    answer: 1
  },
  {
    id: 40,
    category: "History",
    question: "This sign represents",
    options: ["Left turn", "Left side road junction", "T-Road", "Compulsory go ahead or turn left"],
    answer: 1
  },
  {
    id: 41,
    category: "History",
    question: "This sign represents",
    options: ["Y-Intersection left", "Left side road junction", "Side road left", "Compulsory go ahead or turn left"],
    answer: 0
  },
  {
    id: 42,
    category: "History",
    question: "This sign represents",
    options: ["Right side road junction", "Y-Intersection right", "Side road right", "Compulsory go ahead or turn right"],
    answer: 1
  },
  {
    id: 43,
    category: "History",
    question: "This sign represents",
    options: ["Y-Intersection left", "Turn right", "Y-Intersection", "Y-Intersection right"],
    answer: 2
  },
  {
    id: 44,
    category: "History",
    question: "This sign represents",
    options: ["Right and left road divides", "Staggered junction ahead", "T-Intersection", "Junction ahead"],
    answer: 1
  },
  {
    id: 45,
    category: "History",
    question: "This sign represents",
    options: ["Junction", "Roads from 3 sides join", "Roundabout", "Road restricted"],
    answer: 2
  },

  /* ---------------- Geography (46 - 65) ---------------- */
  {
    id: 46,
    category: "Geography",
    question: "This sign represents",
    options: ["Men at work", "Children playing", "Pedestrian crossing", "Mud on road"],
    answer: 0
  },
  {
    id: 47,
    category: "Geography",
    question: "This sign represents",
    options: ["Unguarded level cross", "Guarded level cross", "Barrier ahead", "Road closed"],
    answer: 1
  },
  {
    id: 48,
    category: "Geography",
    question: "This sign represents",
    options: ["Railway station near ", "Level crossing unguarded ", "Level crossing guarded ", "Train coming"],
    answer: 1
  },
  {
    id: 49,
    category: "Geography",
    question: "This sign represents",
    options: ["First aid post ", "Resting place ", "Hospital ", "Clinic"],
    answer: 2
  },
  {
    id: 50,
    category: "Geography",
    question: "This sign represents",
    options: ["First aid post ", "Resting place ", "Hospital ", "Ambulance"],
    answer: 0
  },
  {
    id: 51,
    category: "Geography",
    question: "This sign represents",
    options: ["Hospital ", "Resting place ", "First aid post ", "Clinic"],
    answer: 1
  },
  {
    id: 52,
    category: "Geography",
    question: "This sign represents",
    options: ["No through side road ", "Left turn ", "Bridge ahead ", "Left side service road"],
    answer: 0
  },
  {
    id: 53,
    category: "Geography",
    question: "This sign represents",
    options: ["Service road ahead ", "Main road ahead ", "No through road ", "Bridge ahead"],
    answer: 2
  },
  {
    id: 54,
    category: "Geography",
    question: "This sign represents",
    options: ["Parking prohibited ", "Parking both sides ", "Police aid post ", "Service road on both sides"],
    answer: 1
  },
  {
    id: 55,
    category: "Geography",
    question: "This sign represents",
    options: ["Parking lot – scooters and motorcycles ", "Scooters and motorcycles prohibited ", "Scooters and motorcycles repairing ", "Penalty for scooters if parked"],
    answer: 0
  },
  {
    id: 56,
    category: "Geography",
    question: "This sign represents",
    options: ["No entry for private cars ", "Parking lot taxi / Taxi stand ", "Parking for police vehicles ", "No entry for taxis"],
    answer: 1
  },
  {
    id: 57,
    category: "Geography",
    question: "The sign represents:",
    options: [
      "Petrol pump",
      "Parking lot – Cycle Rickshaws",
      "Auto Rickshaw parking prohibited",
      "Parking lot – Auto Rickshaws"
    ],
    answer: 1
  },
  {
    id: 58,
    category: "Geography",
    question: "The sign represents:",
    options: [
      "Keep right side",
      "Compulsory turn to right",
      "Parking on the right allowed",
      "None of the above"
    ],
    answer: 2
  },
  {
    id: 59,
    category: "Geography",
    question: "Which of these lights will come after Amber at a traffic light?",
    options: [
      "Red",
      "Green",
      "Green arrow light",
      "Red or green"
    ],
    answer: 3
  },
  {
    id: 60,
    category: "Geography",
    question: "When a vehicle is approaching with flashing red or blue light you should:",
    options: [
      "Keep to the left of the road and slow down",
      "Stop where you are",
      "Ignore the vehicle",
      "Drive as fast as possible"
    ],
    answer: 0
  },
  {
    id: 61,
    category: "Geography",
    question: "You can open the doors on the traffic side (right side) when:",
    options: [
      "Traffic is clear",
      "The car stops completely",
      "After signaling other cars to side",
      "If you can open and close suddenly"
    ],
    answer: 0
  },
  {
    id: 62,
    category: "Geography",
    question: "When you observe an amber traffic light glowing in an intersection, you should:",
    options: [
      "Hurry to cross",
      "Stop at the stop line",
      "Proceed across the intersection with caution",
      "None of the above"
    ],
    answer: 2
  },
  {
    id: 63,
    category: "Geography",
    question: "When you are approaching a roundabout which you are about to enter you should:",
    options: [
      "Continue into the circular traffic at slow speed",
      "Give way to the vehicles coming from the right direction",
      "Use the outside lane only",
      "Use the inside lane only"
    ],
    answer: 1
  },
  {
    id: 64,
    category: "Geography",
    question: "When you approach an intersection and you are in main road without traffic lights, police man and traffic signs, you should:",
    options: [
      "Stop the vehicle and get down from vehicle to check there is no vehicle from other roads and proceed",
      "Stop the vehicle and proceed with caution",
      "Not change speed if the way is clear",
      "Slow down and be cautious to negotiate the intersection"
    ],
    answer: 3
  },
  {
    id: 65,
    category: "Geography",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from front and pass the vehicles coming from the left",
      "Request to stop the vehicle from front and pass the vehicles coming from behind",
      "Request to stop the vehicle from behind and front",
      "Request to pass the vehicle from behind and front"
    ],
    answer: 2
  },

  /* ---------------- Technology (66 - 80) ---------------- */
  {
    id: 66,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from front",
      "Request to stop the vehicle from behind",
      "Request to pass the vehicle from front",
      "Request to stop the vehicle from behind"
    ],
    answer: 0
  },
  {
    id: 67,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from behind",
      "Request to pass the vehicle from behind",
      "Request to stop the vehicle from front",
      "Request to pass the vehicle from left side"
    ],
    answer: 0
  },
  {
    id: 68,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from right",
      "Request to pass the vehicle from behind",
      "Request to stop the vehicle from left",
      "To start one side vehicles"
    ],
    answer: 3
  },
  {
    id: 69,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from behind and front",
      "Request to pass the vehicles coming from right and left side",
      "Request to stop the vehicles coming from right and left side",
      "Request to pass the vehicle from behind and front"
    ],
    answer: 2
  },
  {
    id: 70,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from left",
      "To start vehicles on T-point",
      "Request to stop the vehicle from right",
      "Request to stop the vehicles coming from left and pass vehicles from front"
    ],
    answer: 1
  },
  {
    id: 71,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "To change sign",
      "Request to stop the vehicle from left",
      "Request to stop the vehicles coming from left and pass vehicles from front",
      "To manage vehicles on T-point"
    ],
    answer: 3
  },
  {
    id: 72,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "To start vehicles approaching from left side",
      "To start vehicles approaching from right side",
      "Request to pass the vehicles coming from left and stop vehicles from front",
      "Request to pass the vehicles coming from right and left side"
    ],
    answer: 0
  },
  {
    id: 73,
    category: "Technology",
    question: "Over speeding or dangerous driving may:",
    options: [
      "Attract a strict warning from the authorities",
      "Be an offence and be punishable",
      "Attract other road users",
      "Reach the destination without delay"
    ],
    answer: 1
  },
  {
    id: 74,
    category: "Technology",
    question: "The safe way to stop the vehicle:",
    options: [
      "Press clutch and then brake",
      "Press brake and then clutch",
      "Press clutch and brake simultaneously",
      "All of the above are correct"
    ],
    answer: 1
  },
  {
    id: 75,
    category: "Technology",
    question: "A driver shall drive in one way:",
    options: [
      "Only in the direction specified by the sign board",
      "Reverse direction in emergencies",
      "Both ways on Sundays",
      "Not permitted to drive on one ways"
    ],
    answer: 0
  },
  {
    id: 76,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Intends to turn left",
      "Intends to turn right",
      "Intends to slow down the vehicle",
      "Request to stop all other vehicles"
    ],
    answer: 0
  },
  {
    id: 77,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Intends to go straight",
      "Intends to slow down the vehicle",
      "Intends to turn right",
      "Intends to stop the vehicle"
    ],
    answer: 2
  },
  {
    id: 78,
    category: "Technology",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle coming behind",
      "Intends to turn right",
      "Intends to go straight",
      "Intends to stop the vehicle"
    ],
    answer: 3
  },
  {
    id: 79,
    category: "Geography",
    question: "The continuous amber line in the centre of the road means:",
    options: [
      "Overtake with caution",
      "Overtaking prohibited",
      "Stop with caution",
      "No parking zone"
    ],
    answer: 1
  },
  {
    id: 80,
    category: "Technology",
    question: "If you meet an obstruction on your side of the road, you should:",
    options: [
      "Use the opposite lane without priority to oncoming traffic",
      "Accelerate to move quickly",
      "Give way to oncoming traffic",
      "Stop the vehicle"
    ],
    answer: 2
  },

  /* ---------------- General Knowledge (81 - 100) ---------------- */
  {
    id: 81,
    category: "General Knowledge",
    question: "The white line along the side of the road:",
    options: [
      "Means no parking",
      "Means no overtaking",
      "Edge of carriageway",
      "Means no stopping"
    ],
    answer: 2
  },
  // 02/12/2026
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
