
/* ==========================================================================
   QuizCraft - Question bank
   100 questions, each with exactly 4 options and 1 correct answer.
   `answer` is the 0-based index of the correct option in `options`.
   ========================================================================== */

const QUIZ_QUESTIONS = [
  {
    id: 1,
    image: null,
    question: "The driver of a vehicle shall not take U-turn...",
    options: ["In a road where there is no traffic restrictions", "In a busy road", "When there are vehicles passing through the left", ""],
    answer: 1
  },
  {
    id: 2,
    image: "images/1.png",
    question: "This sign represents",
    options: ["Give way", "Hospital ahead", "Trafficisland ahead", "One way sign"],
    answer: 0
    
  },
  {
    id: 3,
    image: "images/2.png",
    question: "This sign represents",
    options: ["No entry sign", "One way sign", "No Entry for cars and motor cycles sign", "Road closed sign"],
    answer: 0
  },
  {
    id: 4,
    image: "images/3.png",
    question: "This sign represents",
    options: ["No entry sign", "NO vehicles in both direction sign", "One-way traffic sign", "None of the above"],
    answer: 2
  },
  {
    id: 5,
    image: "images/4.png",
    question: "This sign represents",
    options: ["Horn prohibited", "Compulsory sound horn", "May sound horn", "None of the above"],
    answer: 0
  },
  {
    id: 6,
    image: "images/5.png",
    question: "This sign represents",
    options: ["Bullock cart prohibited", "Cycle prohibited", "All vehicles prohibited", "No entry"],
    answer: 0
  },
  {
    id: 7,
    image: "images/6.png",
    question: "This sign represents",
    options: ["U-Turn Prohibited sign", "Right turn prohibited sign", "Overtaking through left prohibited sign", "Right turn sign"],
    answer: 1
  },
  {
    id: 8,
    image: "images/7.png",
    question: "This sign represents",
    options: ["Overtaking prohibited  through the left side", "Turn left ", "Left turn prohibited", "None of the above"],
    answer: 2
  },
  {
    id: 9,
    image: "images/8.png",
    question: "This sign represents",
    options: ["Right turn prohibited", "Sharp curve to the right", "U-Turn Prohibited", "Right hand curve"],
    answer: 2
  },
  {
    id: 10,
    image: "images/9.webp",
    question: "This sign represents",
    options: ["Speed limit 2 km/h", "No entry for vehicles having more than 2 meters width", "No entry for vehicles having more than 2 meters height", "No entry for vehicles having more than 2 meters radius"],
    answer: 1
  },
  {
    id: 11,
    image: "images/10.png",
    question: "This sign represents",
    options: ["Entry only for vehicles with height above 3.5 meters", "Entry only for vehicles with width above 3.5 meters", "Entry for vehicles having height not exceeding 3.5 meters", "Entry for vehicles having height exceeding 3.5 meters"],
    answer: 2
  },
  {
    id: 12,
    image: "images/11.webp",
    question: "This sign represents",
    options: ["Drive the vehicle not exceeding 50 km/hr", "Drive the vehicle at 50 km/hr", "Drive the vehicle exceeding 50 km/hr", "School zone sign"],
    answer: 0
  },
  {
    id: 13,
    image: "images/12.png",
    question: "This sign represents",
    options: ["End of restriction", "Do not stop", "No parking", "No stopping"],
    answer: 2
  },
  {
    id: 14,
    image: "images/13.png",
    question: "This sign represents",
    options: ["Bus Stop", "Bus way", "Mandatory bus track", "Bus parking"],
    answer: 0
  },
  {
    id: 15,
    image: "images/14.png",
    question: "This sign represents",
    options: ["Keep left", "There is no road to the left", "Compulsory turn left", "Left turn"],
    answer: 2
  },
  {
    id: 16,
    image: "images/15.png",
    question: "This sign represents",
    options: ["Compulsory one way", "Compulsory straight ahead", "No side roads", "Unit directional traffic"],
    answer: 1
  },
  {
    id: 17,
    image: "images/16.png",
    question: "This sign represents",
    options: ["Road to the right in front", "There are roads ahead and to the right", "Compulsory go ahead or turn to right", "Right hand curve in straight road"],
    answer: 2
  },
  {
    id: 18,
    image: "images/17.png",
    question: "This sign represents",
    options: ["Compulsory ahead or turn right", "Left hand curve in straight road", "Side road ahead", "Compulsory ahead or turn left"],
    answer: 3
  },
  {
    id: 19,
    image: "images/18.png",
    question: "This sign represents",
    options: ["Road closed", "No parking", "End of speed restriction", "No entry"],
    answer: 2
  },
  {
    id: 20,
    image: "images/19.png",
    question: "This sign represents",
    options: ["Entry through right side prohibited", "Entry through left side prohibited", "No entry", "Overtaking prohibited"],
    answer: 3
  },
  {
    id: 21,
    image: "images/20.png",
    question: "This sign represents",
    options: ["No entry", "One way traffic", "No entry for both side vehicles", "Overtaking prohibited"],
    answer: 1
  },
  {
    id: 22,
    image: "images/21.png",
    question: "This sign represents",
    options: ["Turn right ahead", "Right hairpin bend", "Keep right", "Right hand curve"],
    answer: 3
  },
  {
    id: 23,
    image: "images/22.png",
    question: "This sign represents",
    options: ["Left hand curve", "Left ascent", "Keep left", "Turn left ahead"],
    answer: 0
  },
  {
    id: 24,
    image: "images/23.png",
    question: "This sign represents",
    options: ["Right hairpin bend", "Right turn ahead", "Right descent", "Right hand curve"],
    answer: 0
  },
  {
    id: 25,
    image: "images/24.png",
    question: "This sign represents",
    options: ["Left hand curve", "Turn left ahead", "Left hairpin bend", "Keep left"],
    answer: 2
  },

  {
    id: 26,
    image: "images/25.png",
    question: "This sign represents",
    options: ["Left descent", "Left reverse bend", "Left hairpin bend", "Left hand curve"],
    answer: 1
  },
  {
    id: 27,
    image: "images/26.png",
    question: "This sign represents",
    options: ["Right reverse bend", "Right hairpin bend", "Turn right and go ahead", "Right hand curve"],
    answer: 1
  },
  {
    id: 28,
    image: "images/27.png",
    question: "This sign represents",
    options: ["Steep ascent", "Steep descent", "Hill climbing", "Towing vehicle"],
    answer: 0
  },
  {
    id: 29,
    image: "images/28.png",
    question: "This sign represents",
    options: ["Steep ascent", "Towing vehicle", "Slippery road", "Steep descent"],
    answer: 3
  },
  {
    id: 30,
    image: "images/29.png",
    question: "This sign represents",
    options: ["Narrow road ahead", "Tunnel entry", "Roads on both sides ahead", "Narrow bridge ahead"],
    answer: 0
  },
  {
    id: 31,
    image: "images/30.png",
    question: "This sign represents",
    options: ["Narrow road ahead", "Y-Intersection", "Road widens ahead", "Roads on both sides in front"],
    answer: 2
  },
  {
    id: 32,
    image: "images/31.png",
    question: "This sign represents",
    options: ["Falling rocks", "Slippery road", "Dip on road", "Loose gravel"],
    answer: 3
  },
  {
    id: 33,
    image: "images/32.png",
    question: "This sign represents",
    options: ["Cycle track", "Cycle crossing prohibited", "Cycle crossing", "Motorcycle track"],
    answer: 0
  },
  {
    id: 34,
    image: "images/33.png",
    question: "This sign represents",
    options: ["Cattle prohibited", "Possibility of cattle on road", "Vehicles carrying cattle prohibited", "Vehicles carrying cattle allowed"],
    answer: 1
  },
  {
    id: 35,
    image: "images/34.png",
    question: "This sign represents",
    options: ["School ahead", "Pedestrians crossing", "Footpath for school children", "School children crossing"],
    answer: 0
  },
  {
    id: 36,
    image: "images/35.png",
    question: "This sign represents",
    options: ["Bridge ahead", "Ferry", "Airport ahead", "Ship port ahead"],
    answer: 1
  },
  {
    id: 37,
    image: "images/36.png",
    question: "This sign represents",
    options: ["Barrier ahead", "Railway crossing ahead", "Weighbridge ahead", "Ferry"],
    answer: 0
  },
  {
    id: 38,
    image: "images/37.png",
    question: "This sign represents",
    options: ["Drainage in middle", "Bridge ahead", "Gap in median", "U-turn"],
    answer: 2
  },
  {
    id: 39,
    image: "images/38.png",
    question: "This sign represents",
    options: ["No parking I", "Cross road", "Road ends", "No entry"],
    answer: 1
  },
  {
    id: 40,
    image: "images/39.png",
    question: "This sign represents",
    options: ["Left turn", "Left side road junction", "T-Road", "Compulsory go ahead or turn left"],
    answer: 1
  },
  {
    id: 41,
    image: "images/40.png",
    question: "This sign represents",
    options: ["Y-Intersection left", "Left side road junction", "Side road left", "Compulsory go ahead or turn left"],
    answer: 0
  },
  {
    id: 42,
    image: "images/41.png",
    question: "This sign represents",
    options: ["Right side road junction", "Y-Intersection right", "Side road right", "Compulsory go ahead or turn right"],
    answer: 1
  },
  {
    id: 43,
    image: "images/42.png",
    question: "This sign represents",
    options: ["Y-Intersection left", "Turn right", "Y-Intersection", "Y-Intersection right"],
    answer: 2
  },
  {
    id: 44,
    image: "images/43.png",
    question: "This sign represents",
    options: ["Right and left road divides", "Staggered junction ahead", "T-Intersection", "Junction ahead"],
    answer: 1
  },
  {
    id: 45,
    image: "images/44.png",
    question: "This sign represents",
    options: ["Junction", "Roads from 3 sides join", "Roundabout", "Road restricted"],
    answer: 2
  },

  {
    id: 46,
    image: "images/45.png",
    question: "This sign represents",
    options: ["Men at work", "Children playing", "Pedestrian crossing", "Mud on road"],
    answer: 0
  },
  {
    id: 47,
    image: "images/46.png",
    question: "This sign represents",
    options: ["Unguarded level cross", "Guarded level cross", "Barrier ahead", "Road closed"],
    answer: 1
  },
  {
    id: 48,
    image: "images/47.png",
    question: "This sign represents",
    options: ["Railway station near ", "Level crossing unguarded ", "Level crossing guarded ", "Train coming"],
    answer: 1
  },
  {
    id: 49,
    image: "images/48.png",
    question: "This sign represents",
    options: ["First aid post ", "Resting place ", "Hospital ", "Clinic"],
    answer: 2
  },
  {
    id: 50,
    image: "images/49.png",
    question: "This sign represents",
    options: ["First aid post ", "Resting place ", "Hospital ", "Ambulance"],
    answer: 0
  },
  {
    id: 51,
    image: "images/50.png",
    question: "This sign represents",
    options: ["Hospital ", "Resting place ", "First aid post ", "Clinic"],
    answer: 1
  },
  {
    id: 52,
    image: "images/51.png",
    question: "This sign represents",
    options: ["No through side road ", "Left turn ", "Bridge ahead ", "Left side service road"],
    answer: 0
  },
  {
    id: 53,
    image: "images/52.png",
    question: "This sign represents",
    options: ["Service road ahead ", "Main road ahead ", "No through road ", "Bridge ahead"],
    answer: 2
  },
  {
    id: 54,
    image: "images/53.png",
    question: "This sign represents",
    options: ["Parking prohibited ", "Parking both sides ", "Police aid post ", "Service road on both sides"],
    answer: 1
  },
  {
    id: 55,
    image: "images/54.png",
    question: "This sign represents",
    options: ["Parking lot – scooters and motorcycles ", "Scooters and motorcycles prohibited ", "Scooters and motorcycles repairing ", "Penalty for scooters if parked"],
    answer: 0
  },
  {
    id: 56,
    image: "images/55.png",
    question: "This sign represents",
    options: ["No entry for private cars ", "Parking lot taxi / Taxi stand ", "Parking for police vehicles ", "No entry for taxis"],
    answer: 1
  },
  {
    id: 57,
    image: "images/56.png",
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
    image: "images/57.png",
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
    image: null,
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
    image: null,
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
    image: null,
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
    image: null,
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
    image: null,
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
    image: null,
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
    image: "images/58.png",
    question: "This sign represents:",
    options: [
      "Request to stop the vehicle from front and pass the vehicles coming from the left",
      "Request to stop the vehicle from front and pass the vehicles coming from behind",
      "Request to stop the vehicle from behind and front",
      "Request to pass the vehicle from behind and front"
    ],
    answer: 2
  },

  {
    id: 66,
    image: "images/59.png",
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
    image: "images/60.png",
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
    image: "images/61.png",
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
    image: "images/62.png",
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
    image: "images/63.png",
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
    image: "images/64.png",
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
    image: "images/65.png",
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
    image: null,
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
    image: null,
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
    image: null,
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
    image: "images/66.png",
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
    image: "images/67.png",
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
    image: "images/68.png",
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
    image: null,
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
    image: null,
    question: "If you meet an obstruction on your side of the road, you should:",
    options: [
      "Use the opposite lane without priority to oncoming traffic",
      "Accelerate to move quickly",
      "Give way to oncoming traffic",
      "Stop the vehicle"
    ],
    answer: 2
  },

  {
    id: 81,
    image: null,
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
    image: null,
    question: "While approaching a road under repair, you comply with the permitted speed limit:",
    options: [
      "During day time and work is going on",
      "During night time only",
      "Whenever work going on",
      "At all times"
    ],
    answer: 3
  },
  {
    id: 83,
    image: null,
    question: "A motorcycle rider observes a signboard which indicates restriction ends, can he travel at a speed of:",
    options: [
      "More than 50 kmph",
      "Maximum speed of the vehicle",
      "Not more than 50 km/hr",
      "Depends upon the speed limit of the particular road"
    ],
    answer: 3
  },
  {
    id: 84,
    image: null,
    question: "When a pedestrian steps onto a zebra crossing in front of you to cross the road, you should:",
    options: [
      "Stop before the stop line and treat it as a stop signal.",
      "Stop your vehicle and treat it as a stop signal.",
      "Sound horn and speed up your vehicle to cross before him if you are in an emergency.",
      "If the signal is red, stop the vehicle for crossing; otherwise not required."
    ],
    answer: 0
  },
  {
    id: 85,
    image: null,
    question: "If permitted, a free turn signal can be taken in a junction:",
    options: [
      "While travelling straight.",
      "While taking a left turn.",
      "While taking a right turn.",
      "All of the above."
    ],
    answer: 1
  },
  {
    id: 86,
    image: "images/69.png",
    question: "As shown in the picture, what does the broken line in the road mean?",
    options: [
      "No restriction for crossing the line.",
      "You can cross the line when it is safe and come back after overtaking.",
      "You can enter or leave the road.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 87,
    image: "images/70.png",
    question: "As shown in the picture, continuous white line in the road means:",
    options: [
      "No restriction for crossing the line.",
      "You cannot cross the line in any circumstances.",
      "You can cross and drive freely in an emergency.",
      "You can cross the line when it is safe and come back after overtaking."
    ],
    answer: 2
  },
  {
    id: 88,
    image: "images/71.png",
    question: "As shown in the picture, double continuous white line in the road means:",
    options: [
      "You cannot cross the line in any circumstances.",
      "Acts as a median between two lines.",
      "These lines are double dividing lines.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 89,
    image: "images/72.png",
    question: "As shown in the picture, yellow solid centre line means:",
    options: [
      "No restriction for crossing the line.",
      "Stop line.",
      "You cannot cross the line in any circumstances as it acts as a median.",
      "You can cross the line when it is safe and come back after overtaking."
    ],
    answer: 2
  },
  {
    id: 90,
    image: "images/73.png",
    question: "As shown in the picture, edge line means:",
    options: [
      "Edge line marked at the edge of the road.",
      "Edge line area continues where the yellow line.",
      "Edge line helps you see where you are going.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 91,
    image: "images/74.png",
    question: "As shown in the picture, rumble strips mean:",
    options: [
      "Raised pieces of material horizontally placed across the carriageway.",
      "Rumble strips are displayed on edge lines or dividing lines.",
      "When you drive over rumble strips, they make a rumbling sound and your vehicle vibrates to warn you.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 92,
    image: "images/75.png",
    question: "As shown in the picture, what does the green-yellow continuous line near the edge of the road mean?",
    options: [
      "Vehicles should stop at the stopping restriction.",
      "You can park the vehicle there.",
      "You can stop the vehicle there.",
      "All of the above."
    ],
    answer: 0
  },
  {
    id: 93,
    image: "images/76.png",
    question: "As shown in the picture, traffic islands/median strips marked on the centre of the road mean:",
    options: [
      "Traffic islands are raised areas on a road to direct traffic.",
      "Median strips are areas that separate vehicles travelling in opposite directions.",
      "You must not stop or park on a median strip unless a sign says it is a median strip parking area.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 94,
    image: "images/77.png",
    question: "As shown in the picture, zebra white or yellow marking on the side of the road means:",
    options: [
      "These lines ensure the sustained flow of traffic by indicating to drivers that stopping or parking is prohibited.",
      "Usually found near pedestrian crossings and outside important buildings such as schools, police stations and hospitals.",
      "They are introduced to prevent accidents and contribute to a safer road environment.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 95,
    image: "images/78.png",
    question: "In a zigzag line marked road, if the vehicle in front of you stops, then:",
    options: [
      "You may need to reverse the vehicle.",
      "You can overtake if no vehicle is coming from the opposite side.",
      "Wait until the vehicle in front of you moves, as there may be pedestrians crossing.",
      "You can overtake by pressing the horn or giving a signal."
    ],
    answer: 3
  },
  {
    id: 96,
    image: "images/79.png",
    question: "As shown in the picture, Yellow Box Junction marked on the road means:",
    options: [
      "You may enter a Yellow Box Junction if the exit ahead is clear.",
      "Before entering a Yellow Box Junction, ensure that there is space ahead for your vehicle to cross the junction without stopping in the box.",
      "Stopping in a Yellow Box Junction is penalised.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 97,
    image: "images/80.png",
    question: "In the picture, if you want to take a \"U\" turn on this road, you should:",
    options: [
      "Move forward since prohibited.",
      "Look in the mirror, give signal and turn.",
      "Show the signal, pass the vehicle from the opposite direction and turn.",
      "You have an emergency and no vehicle coming from the opposite side, you can cross."
    ],
    answer: 0
  },
  {
    id: 98,
    image: "images/81.png",
    question: "When you want to change from one lane to another, you should:",
    options: [
      "Check for a safe space through the rear-view mirror and change the lane if it is safe to do so.",
      "Check blind spot and give proper turn signal before you intend to change lane.",
      "Double-check for safe space and gradually change the lane with proper signal.",
      "All of the above."
    ],
    answer: 3
  },
  {
    id: 99,
    image: "images/82.png",
    question: "Double broken lines marked across the road mean:",
    options: [
      "Entering a major road, give way to vehicles coming from the right.",
      "Entering a major road and free to take left or right turn.",
      "Stop before proceeding.",
      "Don't cross the line."
    ],
    answer: 0
  },
  {
    id: 100,
    image: "images/83.png",
    question: "This direction symbol between dotted lines indicates:",
    options: [
      "Left ahead.",
      "Cautioning drivers to return to lane if you are overtaking.",
      "Overtaking allowed area.",
      "Left-side road lane."
    ],
    answer: 1
  },
  {
    id: 101,
    image: null,
    question: "While you reach a junction with limited visibility, you should:",
    options: ["Look both sides and move slowly.", "Look at the right side and move slowly.", "Move quickly.", "Move slowly."],
    answer: 0
  },
  {
    id: 102,
    image: null,
    question: "You are driving on a well-lit carriageway at night. You must:",
    options: ["Use your headlight on high beam.", "Always use your headlight in low beam.", "Always use hazard light.", "Always use fog lamp."],
    answer: 1
  },
  {
    id: 103,
    image: null,
    question: "While travelling on a carriageway at night with other vehicles just ahead, the better switched-on light should be:",
    options: ["Hazard warning light.", "Low beam headlight.", "High beam headlight.", "Use flashlight."],
    answer: 1
  },
  {
    id: 104,
    image: null,
    question: "When you approach a bridge, you should:",
    options: ["Slow down and do not overtake.", "Beware of pedestrians.", "Switch on the headlights.", "Move the vehicle as fast as possible to pass the bridge first."],
    answer: 0
  },
  {
    id: 105,
    image: null,
    question: "When approaching a right-hand curve, you should keep well to the left in a two-lane road:",
    options: ["To improve your view of the road.", "To avoid skid.", "To pass the vehicle from behind.", "To provide space for other vehicles to overtake."],
    answer: 0
  },
  {
    id: 106,
    image: null,
    question: "While driving through a main road, another vehicle is reversing from a side road. You should:",
    options: ["Move to the opposite side of the road.", "Sound your horn and be prepared to stop.", "Switch on the headlights.", "Speed up and drive through quickly."],
    answer: 1
  },
  {
    id: 107,
    image: null,
    question: "Approaching a crossroad, the driver of the long vehicle ahead of you signals right and you are also intending to turn right. You should:",
    options: ["Sound horn and warn the driver.", "Wait behind the vehicle.", "Overtake on the right-hand side.", "You should stop the vehicle."],
    answer: 1
  },
  {
    id: 108,
    image: null,
    question: "Before you make a \"U\" turn, you should:",
    options: ["Select the neutral gear and the indicator.", "Switch on the right-turn signal, watch the rear-view mirror and turn slowly.", "Wait for the signal to turn red.", "Signal, stop and make a left turn."],
    answer: 1
  },
  {
    id: 109,
    image: null,
    question: "You are intending to turn left; you should position your vehicle at:",
    options: ["The centre lane.", "The stop lane.", "On the shoulder lane of the road.", "The left-hand lane."],
    answer: 1
  },
  {
    id: 110,
    image: null,
    question: "You must not reverse your vehicle:",
    options: ["On a busy road.", "On a one-way road.", "From a side road to a main road.", "All of the above."],
    answer: 3
  },
  {
    id: 111,
    image: null,
    question: "When approaching from the rear, where two lanes of traffic have stopped at a signal, you should:",
    options: ["Pass the entire vehicle and stop in front of them.", "Stop behind the last vehicle in the appropriate lane.", "Stop wherever you get space.", "You should follow other drivers."],
    answer: 1
  },
  {
    id: 112,
    image: null,
    question: "While driving, you start feeling tired or unable to concentrate. You should:",
    options: ["Stop as soon as it is safe to do so and take rest.", "Switch on the stereo to help you concentrate.", "Speed up to get your destination sooner.", "Make a phone call and try to concentrate."],
    answer: 0
  },
  {
    id: 113,
    image: null,
    question: "During a journey, if you are feeling ill and unable to concentrate, what should you do?",
    options: ["Switch on the stereo to help you concentrate.", "Continue your journey and keep your windows open.", "Stop in a safe place and, if possible, seek medical attention.", "Increase your speed to reach your destination as early as possible."],
    answer: 2
  },
  {
    id: 114,
    image: null,
    question: "When stopping on an uphill gradient, one should:",
    options: ["Hold the vehicle on gear.", "Hold the vehicle on the clutch.", "Hold the vehicle on the foot brake.", "Hold the vehicle on the hand brake."],
    answer: 2
  },
  {
    id: 115,
    image: null,
    question: "Hazard warning lamps may only be used at certain times:",
    options: ["For fast-moving vehicles in a busy junction.", "For overtaking.", "For emergency parking, especially on highways and busy roads.", "All of the above."],
    answer: 3
  },
  {
    id: 116,
    image: null,
    question: "Before you open the right-side doors while parking, you should:",
    options: ["Ensure that no vehicle is passing by.", "Quickly open the door and get down.", "You should open your window glass.", "Do not open the right doors and get down through the left only."],
    answer: 0
  },
  {
    id: 117,
    image: null,
    question: "You are driving a tipper vehicle carrying loose dry sand. Why should you cover this load properly?",
    options: ["To stop handling being affected.", "To set your rearward vision.", "To prevent sand from being blown into the eyes of other road users.", "To prevent water entry."],
    answer: 2
  },
  {
    id: 118,
    image: null,
    question: "What should be checked first before turning to the left?",
    options: ["The right-side rear-view mirror.", "The left-side rear-view mirror.", "Look behind over your right shoulder.", "The centre mirror."],
    answer: 1
  },
  {
    id: 119,
    image: null,
    question: "A driver of a motor car driving behind a long truck can keep a braking distance:",
    options: ["Safe distance.", "Around half the length of the truck.", "Around a distance equal to the length of the truck.", "None of the above."],
    answer: 0
  },
  {
    id: 120,
    image: null,
    question: "Pedestrians should walk on the _____ side of the road.",
    options: ["Right.", "Left.", "Middle.", "None of the above."],
    answer: 0
  },
  {
    id: 121,
    image: null,
    question: "The mandatory signs giving orders are mostly in:",
    options: ["Red/Blue circles.", "Red triangles.", "Blue rectangles.", "Yellow circles."],
    answer: 0
  },
  {
    id: 122,
    image: null,
    question: "Reverse driving is permitted only for:",
    options: ["Minimum distance required for changing direction.", "During night driving.", "Driving on ghat roads.", "Only on one ways."],
    answer: 0
  },
  {
    id: 123,
    image: null,
    question: "Precautions to be followed during parking at night:",
    options: ["Park on the service road and use the parking light and hand brake.", "Park outside the carriageway and use the parking light and hand brake.", "Use a tyre jack to prevent rolling.", "Park the vehicle on the footpath away from traffic."],
    answer: 1
  },
  {
    id: 124,
    image: null,
    question: "When you are driving on a four-lane road, the vehicle in front of you is moving slowly in the right lane and the road ahead is clear. For overtaking, you should:",
    options: ["Not overtake.", "Pass the vehicle from the left side.", "Pass the vehicle from the convenient side.", "Pass the vehicle from the right-hand side after getting a signal from the vehicle in front."],
    answer: 3
  },
  {
    id: 125,
    image: null,
    question: "You should not overtake:",
    options: ["When the road ahead is not visible.", "On curves.", "On junctions.", "All of the above."],
    answer: 3
  },
  {
    id: 126,
    image: null,
    question: "While driving a motorcycle or an auto-rickshaw, hand signals can be shown by using:",
    options: ["Both hands.", "Right hand only.", "Left hand only.", "No hand signal."],
    answer: 1
  },
  {
    id: 127,
    image: null,
    question: "While parking the vehicle, you should:",
    options: ["Park on the carriageway with the parking brake engaged.", "Keep on the service road with the parking brake engaged.", "Park parallel to the kerb in such a way that it does not obstruct or cause inconvenience to others.", "None of the above."],
    answer: 2
  },
  {
    id: 128,
    image: null,
    question: "To drive a vehicle with expired insurance, one:",
    options: ["Should drive cautiously to avoid any accident or loss to a third party.", "Should not drive.", "May drive if the driver has a valid personal life insurance policy.", "May drive if all passengers give consent."],
    answer: 1
  },
  {
    id: 129,
    image: null,
    question: "On a _____ when vehicles approach from the opposite side, the driver travelling downhill shall:",
    options: ["Drive fast before the opposite vehicle enters.", "Switch on the headlights and take away.", "Give preference to the vehicles going down.", "Give preference to the vehicles going up."],
    answer: 3
  },
  {
    id: 130,
    image: null,
    question: "Fitment of multi-toned horns on a motor vehicle is:",
    options: ["Permitted for all vehicles.", "Permitted only for emergency purposes.", "Permitted only for interstate buses.", "An offence under the law as it causes noise pollution."],
    answer: 3
  },
  {
    id: 131,
    image: null,
    question: "What is a blind spot?",
    options: ["An area not seen in your rear-view mirrors.", "An area not covered by headlights.", "An area not covered by the rear-view mirror inside your vehicle.", "An area where the accident rate is more."],
    answer: 0
  },
  {
    id: 132,
    image: null,
    question: "How does alcohol affect your driving?",
    options: ["It reduces your attention.", "It reduces your concentration and attention.", "It increases your confidence.", "It reduces your concentration."],
    answer: 1
  },
  {
    id: 133,
    image: null,
    question: "You are driving behind a large vehicle. How can you improve your view ahead?",
    options: ["Overtake as soon as you can.", "Overtake as soon as you can.", "Stay further back.", "Increase your speed."],
    answer: 2
  },
  {
    id: 134,
    image: null,
    question: "What must you do if your vehicle is involved in an accident?",
    options: ["Stop at the scene of the accident, give First Aid to the victim if possible and help them get medical attention.", "Drive the vehicle to the nearest police station.", "Inform the insurance authorities at the earliest.", "If a mob is there, don't stop the vehicle."],
    answer: 0
  },
  {
    id: 135,
    image: null,
    question: "Your vehicle has hit a parked vehicle. The owner of that vehicle could not be traced at the time. You must:",
    options: ["Leave the accident spot and clear the scene at the earliest.", "Inform the insurance authorities as soon as possible.", "Inform the police station having jurisdiction over the place where the accident occurred within 24 hours.", "Inform the local people."],
    answer: 2
  },
  {
    id: 136,
    image: null,
    question: "A wiper fitted on the windscreen of a vehicle is for:",
    options: ["Wiping water when washing.", "Cleaning the windshield in any season.", "Giving a signal to the oncoming vehicle to stop approaching.", "Protecting the windscreen."],
    answer: 1
  },
  {
    id: 137,
    image: null,
    question: "Which safety device fitted in a Light Motor Vehicle protects the driver from injury?",
    options: ["Seat positioning.", "Seat belt.", "Seat tightener.", "Headrest."],
    answer: 1
  },
  {
    id: 138,
    image: null,
    question: "During the night, a car driving towards you with high beam on, the driver of that car is:",
    options: ["A safe driver since high beam lights up the road.", "Protecting other road users.", "None of the above.", "None of the above."],
    answer: 0
  },
  {
    id: 139,
    image: null,
    question: "While passing a procession, body of troops or men at work, you should:",
    options: ["Proceed at regular speed.", "Stop the vehicle to complete the work.", "Drive carefully and proceed with not more than 25 km/hr.", "Stop and proceed."],
    answer: 2
  },
  {
    id: 140,
    image: null,
    question: "The colour of the registration plate of a motor cab is:",
    options: ["Black letters on white background.", "White letters on yellow background.", "Yellow letters on black background.", "Black letters on yellow background."],
    answer: 3
  },
  {
    id: 141,
    image: null,
    question: "The colour of the registration plate of a rent cab is:",
    options: ["Black letters on white background.", "Yellow letters on black background.", "Black letters on yellow background.", "White letters on yellow background."],
    answer: 2
  },
  {
    id: 142,
    image: null,
    question: "The colour of the registration plate of an electric non-transport vehicle is:",
    options: ["Black letters on green background.", "White letters on green background.", "Yellow letters on green background.", "Yellow letters on green background."],
    answer: 1
  },
  {
    id: 143,
    image: null,
    question: "The colour of the registration plate of an electric transport vehicle is:",
    options: ["Yellow letters on green background.", "Black letters on green background.", "White letters on green background.", "Green letters on white background."],
    answer: 2
  },
  {
    id: 144,
    image: null,
    question: "At a zebra crossing, when pedestrians are waiting to cross the road, you should:",
    options: ["Sound horn and proceed.", "Slow down, sound horn and pass.", "Stop the vehicle and wait till the pedestrians cross the road and then proceed.", "You can pass through the right side if the pedestrian is on the left side or vice versa."],
    answer: 2
  },
  {
    id: 145,
    image: null,
    question: "When a vehicle approaches an unguarded railway level crossing, before crossing it, the driver shall:",
    options: ["Get down from the vehicle and go to the railway track and ensure that no train or trolley is coming from either side.", "Sound horn and cross the track as fast as possible.", "Wait till the train passes.", "Slow down the vehicle and ensure that no train or trolley is coming from either side before crossing."],
    answer: 0
  },
  {
    id: 146,
    image: null,
    question: "How can you distinguish a transport vehicle?",
    options: ["By looking at the tyre size.", "By colour of the vehicle.", "By looking at the number plate of the vehicle.", "All of the above."],
    answer: 2
  },
  {
    id: 147,
    image: null,
    question: "Free passage should be given to the following types of vehicles:",
    options: ["Police vehicles.", "Ambulance and fire service vehicles.", "Vehicles of MVD.", "All of the above."],
    answer: 1
  },
  {
    id: 148,
    image: null,
    question: "A driver of a motor vehicle may overtake:",
    options: ["While driving downhill.", "If the road is sufficiently wide.", "When the driver of the vehicle in front shows the signal to overtake.", "If no vehicles are coming from the opposite direction."],
    answer: 2
  },
  {
    id: 149,
    image: null,
    question: "A driver of a motor vehicle shall drive through:",
    options: ["The right side of the road.", "The left side of the road.", "The centre of the road.", "Any side of the road."],
    answer: 1
  },
  {
    id: 150,
    image: null,
    question: "When a vehicle is parked on the roadside during night:",
    options: ["The vehicle should be locked.", "The person having a licence to drive such a vehicle should be in the driver's seat.", "The parking light shall remain lit.", "All of the above."],
    answer: 2
  },
  {
    id: 151,
    image: null,
    question: "Fog lamps are used:",
    options: ["With dipped headlamps.", "When there is fog.", "When there is dust, storm, rain or snow.", "All of the above."],
    answer: 3
  },
  {
    id: 152,
    image: null,
    question: "Zebra lines are meant for:",
    options: ["Stopping vehicles.", "Pedestrians crossing.", "Giving preference to vehicles.", "Slowing down vehicles."],
    answer: 1
  },
  {
    id: 153,
    image: null,
    question: "When an ambulance is approaching:",
    options: ["Allow passage if there are no vehicles from the opposite side.", "No preference needs to be given.", "The driver shall allow free passage by drawing to the side of the road.", "You can drive faster than the ambulance."],
    answer: 2
  },
  {
    id: 154,
    image: null,
    question: "Red traffic light indicates:",
    options: ["Vehicle can proceed with caution.", "Stop the vehicle.", "Slow down.", "All of the above."],
    answer: 1
  },
  {
    id: 155,
    image: null,
    question: "Overtaking is prohibited in the following circumstances:",
    options: ["When it is likely to cause inconvenience or danger to other traffic.", "When the vehicle in front is increasing speed.", "When the driver of the vehicle in front shows the signal to overtake.", "All of the above."],
    answer: 3
  },
  {
    id: 156,
    image: null,
    question: "Overtaking when approaching a bend is:",
    options: ["Permissible.", "Not permissible.", "Permissible with caution.", "Permissible if no vehicle is coming from the opposite direction."],
    answer: 1
  },
  {
    id: 157,
    image: null,
    question: "Drunken driving is:",
    options: ["Allowed in private vehicles.", "Allowed during night time.", "An offence.", "Allowed in transport vehicles."],
    answer: 2
  },
  {
    id: 158,
    image: null,
    question: "The rear-view mirror is used:",
    options: ["For watching the blind spot.", "For watching the traffic approaching from behind.", "For seeing the back-seat passenger.", "None of the above."],
    answer: 1
  },
  {
    id: 159,
    image: null,
    question: "Boarding in and getting out from a vehicle while in motion is:",
    options: ["Permitted in buses.", "Permitted for motorcycle pillion riders who are sitting side-face.", "Prohibited in all vehicles.", "None of the above."],
    answer: 3
  },
  {
    id: 160,
    image: null,
    question: "Parking is permitted:",
    options: ["In turnings.", "On footpaths where parking is permitted.", "On the carriageway.", "None of the above."],
    answer: 2
  },
  {
    id: 161,
    image: null,
    question: "While turning to a road on the left side of the road in which you are going, you should:",
    options: ["Show the left-turn signal, drive to the centre and turn to the left.", "Sound horn and turn to the left.", "If you are on the left side of the road, then you can turn left.", "Show the left-turn signal, keep to the left side of the road and turn to the left."],
    answer: 3
  },
  {
    id: 162,
    image: null,
    question: "Validity of Pollution Under Control Certificate:",
    options: ["Six months.", "One year.", "Six months for vehicles having emission norms BS III and less and one year for BS IV and above.", "One year for vehicles having emission norms BS III and less and six months for BS IV and above."],
    answer: 2
  },
  {
    id: 163,
    image: null,
    question: "While you are driving with the headlight in high beam during night, if a vehicle approaches from the opposite direction, you will:",
    options: ["Proceed keeping to the left.", "Put the headlight in dim and bright alternately several times.", "Dim the headlight till the vehicle passes.", "Always keep bright."],
    answer: 2
  },
  {
    id: 164,
    image: null,
    question: "Minimum age for getting a licence to drive a motorcycle without gear:",
    options: ["18 years.", "21 years.", "16 years.", "17 years."],
    answer: 0
  },
  {
    id: 165,
    image: null,
    question: "When you see the traffic sign \"School\", you should:",
    options: ["Stop the vehicle, sound horn and proceed.", "Slow down and proceed with caution.", "Sound horn continuously and proceed.", "All of the above."],
    answer: 1
  },
  {
    id: 166,
    image: null,
    question: "The signal while taking a U-turn:",
    options: ["Left-turn signal.", "Right-turn signal.", "Slow-down signal.", "Slow down along with right turn."],
    answer: 1
  },
  {
    id: 167,
    image: null,
    question: "Number of persons that can be carried in the cabin of a Goods Carriage:",
    options: ["5 persons.", "Sufficient persons for loading and unloading the goods.", "As many persons as recorded in the Registration Certificate.", "No persons allowed."],
    answer: 2
  },
  {
    id: 168,
    image: null,
    question: "When your vehicle is being overtaken, you should:",
    options: ["Stop your vehicle and let the vehicle overtake.", "Slow down your vehicle and keep right.", "Not obstruct the other vehicle from overtaking.", "Increase the speed of your vehicle."],
    answer: 1
  },
  {
    id: 169,
    image: null,
    question: "A place where parking is prohibited:",
    options: ["Entrance of hospital.", "Where parking is prohibited.", "On footpath.", "All of the above."],
    answer: 3
  },
  {
    id: 170,
    image: null,
    question: "To reduce the speed, the hand brake is to be used:",
    options: ["To park a vehicle.", "Along with service brake for sudden braking.", "For reducing speed.", "All of the above."],
    answer: 2
  },
  {
    id: 171,
    image: null,
    question: "More than two persons on a two-wheeler is:",
    options: ["Allowed in unavoidable circumstances.", "A violation of law.", "Allowed when the traffic is less.", "All of the above."],
    answer: 1
  },
  {
    id: 172,
    image: null,
    question: "Minimum age for obtaining a driving licence for transport vehicles:",
    options: ["25 years.", "18 years.", "20 years.", "21 years."],
    answer: 2
  },
  {
    id: 173,
    image: null,
    question: "Overtaking is prohibited in the following case:",
    options: ["When there is any traffic.", "Narrow bridge.", "All of the above.", "None of the above."],
    answer: 3
  },
  {
    id: 174,
    image: null,
    question: "If a person ______ the animal may become unmanageable; request to stop a vehicle:",
    options: ["The driver shall stop the vehicle.", "The driver shall proceed, blowing the horn.", "The driver shall reduce the speed.", "The driver shall proceed, if there is space."],
    answer: 0
  },
  {
    id: 175,
    image: null,
    question: "Over speeding:",
    options: ["Is an offence leading to suspension or cancellation of driving licence.", "Is an offence leading to punishment by fine only.", "Is not an offence if there is an emergency.", "Is not an offence."],
    answer: 0
  },
  {
    id: 176,
    image: null,
    question: "When a motor vehicle is involved in an accident:",
    options: ["Shall report to the nearest police station immediately.", "Shall report to the nearest police station within 12 hours.", "Shall report to the nearest police station within 24 hours.", "Shall report to the nearest police station within 48 hours."],
    answer: 2
  },
  {
    id: 177,
    image: null,
    question: "Smoking while driving a public service vehicle:",
    options: ["Can attract suspension of driving licence.", "Can attract fine only.", "Is not an offence.", "Smoking is allowed if passengers allow it."],
    answer: 0
  },
  {
    id: 178,
    image: null,
    question: "Carrying overload in a goods carriage:",
    options: ["Legally not punishable.", "Only fine is attracted.", "Legally punishable with fine and licence suspension.", "None of the above."],
    answer: 2
  },
  {
    id: 179,
    image: null,
    question: "Where the road is marked with a continuous yellow line, the vehicle should:",
    options: ["Not touch or cross the yellow line.", "Allow overtaking only through the right side of the yellow line.", "Cross the line only when overtaking a vehicle in front.", "None of the above."],
    answer: 0
  },
  {
    id: 180,
    image: null,
    question: "While you are driving on gradient roads, you should:",
    options: ["Give precedence to the vehicles coming down the hill.", "Give precedence to the vehicles going up the hill.", "Give precedence to the vehicles carrying heavy loads.", "Give precedence to the heavy vehicles."],
    answer: 1
  },
  {
    id: 181,
    image: null,
    question: "You can overtake a vehicle through the left side if:",
    options: ["The driver of that vehicle indicates his intention to turn right and proceeds to the centre of the road.", "The vehicle to be overtaken is stationary and it is safe to pass it from the left.", "Both vehicles are driving on a multi-lane road and the vehicle ahead can be safely overtaken in a marked lane to the left of the vehicle being overtaken.", "All of the above."],
    answer: 3
  },
  {
    id: 182,
    image: null,
    question: "A vehicle can be seized by authorised officers, if:",
    options: ["The vehicle is not covered by a valid registration or permit.", "The vehicle is not covered by valid insurance.", "The vehicle exceeds the speed limit.", "The vehicle carries overload."],
    answer: 0
  }
];
