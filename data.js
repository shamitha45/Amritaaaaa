/* ==========================================================================
   AMRITA PULSE — Chennai Campus Portal & Visual Guide (data.js)
   Amrita Vishwa Vidyapeetham, Chennai Campus (Vengal, Tiruvallur District)
   ========================================================================== */

(function (global) {
  "use strict";

  /**
   * ADMIN PASSCODE FOR FACULTY PROTOTYPE DEMO
   * Change this value before production deployment.
   */
  const ADMIN_PASSCODE = "AMRITA2026";

  const STORAGE_KEYS = {
    POSTS: "amrita_pulse_posts_v1",
    ADMIN_SESSION: "amrita_pulse_admin_v1",
    GEMINI_KEY: "amrita_pulse_gemini_key_v1"
  };

  const CATEGORIES = [
    "Exams & Academics",
    "Placements (CIR)",
    "Sports",
    "Culturals & Clubs",
    "Circulars"
  ];

  /**
   * Verified Campus Places & Facilities (Amrita Vishwa Vidyapeetham, Chennai)
   */
  const CAMPUS_PLACES = [
    {
      id: "main-academic-block",
      name: "Main Academic Block",
      blockCode: "Block A • Central Academic Wing",
      plate: "academic",
      shortDesc: "B.Tech lecture halls, department offices & Examination Cell",
      departments: [
        "Dept. of Computer Science & Engineering (CSE)",
        "Dept. of AI & Data Science (AI-DS) and Cyber Security",
        "Office of Controller of Examinations & AUMS Academic Cell",
        "Campus Admissions, Principal's Office & Faculty Cabins"
      ],
      hours: "Mon–Fri: 8:00 AM – 6:30 PM | Sat: 8:30 AM – 4:30 PM",
      accessRules: "Amrita student/faculty ID card mandatory. Examination rooms restricted during active test slots.",
      keywords: ["academic", "block", "class", "classroom", "corridor", "admin", "cse", "office"]
    },
    {
      id: "central-library",
      name: "Central Library",
      blockCode: "Block A • East Resource Wing",
      plate: "library",
      shortDesc: "Reference collections, quiet reading halls & IEEE/ACM archives",
      departments: [
        "Textbook Circulation & Reference Issue Desk",
        "Quiet Individual Study Bays with Power Outlets",
        "Digital Library Terminals (IEEE, ACM, Springer Access)",
        "Previous-Semester Question Bank & Project Thesis Archive"
      ],
      hours: "Mon–Fri: 8:00 AM – 6:30 PM (Extended to 9:00 PM during End-Semester Exams) | Sat: 9:00 AM – 5:00 PM",
      accessRules: "Barcode ID scan required at entrance; bags must be stored at the entrance locker counter.",
      keywords: ["library", "book", "books", "shelf", "reading", "study", "desk", "archive"]
    },
    {
      id: "ece-robotics-labs",
      name: "ECE & Engineering Labs",
      blockCode: "Block B • Laboratories & Workshops",
      plate: "labs",
      shortDesc: "ECE, VLSI, Robotics, Cyber Security & Mechanical workshops",
      departments: [
        "Dept. of Electronics & Communication Engineering (ECE) — VLSI & DSP Labs",
        "Embedded Systems, IoT & Autonomous Robotics Testbed",
        "Cyber Security & High-Performance Computing Lab",
        "Dept. of Mechanical Engineering — CAD/CAM & Manufacturing Workshop"
      ],
      hours: "Mon–Fri: 8:30 AM – 5:30 PM | Supervised Project Hours until 6:45 PM with faculty approval",
      accessRules: "Closed-toe footwear, formal lab attire, and ESD bench safety rules enforced.",
      keywords: ["lab", "labs", "ece", "robotics", "mechanical", "cyber", "vlsi", "iot", "circuit", "computer"]
    },
    {
      id: "main-auditorium",
      name: "Main Auditorium",
      blockCode: "Block C • Plenary & Seminar Complex",
      plate: "auditorium",
      shortDesc: "CIR placement briefings, Anokha/tech talks & cultural assemblies",
      departments: [
        "Main Plenary Auditorium (Dual-Screen AV Projection)",
        "Technical Seminar Hall for Guest Lectures & IEEE Symposiums",
        "CIR Pre-Placement Talk & Recruitment Briefing Foyer",
        "Cultural Showcase Stage & Registration Desk"
      ],
      hours: "Open per scheduled seminars, CIR drives, and club events (9:00 AM – 7:00 PM)",
      accessRules: "Check-in 15 minutes prior to CIR briefings or department seminars; formal dress code for placement talks.",
      keywords: ["auditorium", "audi", "hall", "stage", "seminar", "talk", "placement", "podium"]
    },
    {
      id: "campus-cafeteria",
      name: "Campus Cafeteria",
      blockCode: "Central Commons • Dining Pavilion",
      plate: "cafeteria",
      shortDesc: "Student dining hall, refreshment counter & reprography stall",
      departments: [
        "South Indian Tiffin & Vegetarian Meal Dining Counters",
        "Tea, Filter Coffee & Fresh Juice Kiosk",
        "Campus Reprography, Printout & Record-Binding Stall",
        "Shaded Student Commons Seating Area"
      ],
      hours: "Mon–Sat: 7:45 AM – 7:30 PM | Exam-Week Evening Counter until 9:00 PM for hostel residents",
      accessRules: "Open to students, faculty, and campus guests; UPI and meal tokens accepted.",
      keywords: ["cafeteria", "canteen", "food", "dining", "mess", "coffee", "tea", "snack"]
    },
    {
      id: "sports-complex",
      name: "Sports Complex",
      blockCode: "West Grounds • Athletics & Courts",
      plate: "sports",
      shortDesc: "Vengal cricket oval, basketball, football & badminton courts",
      departments: [
        "Vengal Campus Cricket Oval & Turf Practice Nets",
        "Outdoor Basketball & Volleyball Courts",
        "Covered Badminton Courts & Indoor Table Tennis Bay",
        "Dept. of Physical Education & Equipment Issue Desk"
      ],
      hours: "Morning: 6:00 AM – 8:00 AM | Evening: 3:45 PM – 8:00 PM (Floodlights active after 6:00 PM)",
      accessRules: "Non-marking shoes mandatory on badminton courts; student ID deposit required for sports equipment.",
      keywords: ["sports", "cricket", "basketball", "football", "badminton", "ground", "oval", "court"]
    },
    {
      id: "transport-bus-bay",
      name: "Transport & Bus Bay",
      blockCode: "Vengal Main Gate • Transit Hub",
      plate: "transport",
      shortDesc: "Chennai & Tiruvallur university shuttle fleet boarding bays",
      departments: [
        "Koyambedu, Anna Nagar & Poonamallee Route Bays",
        "Avadi, Ambattur & Red Hills Route Bays",
        "Tambaram, Guindy & Velachery Express Bus Bays",
        "Transport & Logistics Pass Verification Desk"
      ],
      hours: "Morning Arrival: 7:45 AM – 8:30 AM | Evening Departures: 4:30 PM & Exam-Special 5:45 PM",
      accessRules: "Valid semester bus pass required at boarding; late-staying students must log 5:45 PM trips by 2:00 PM.",
      keywords: ["bus", "shuttle", "transport", "gate", "bay", "koyambedu", "avadi", "tambaram"]
    }
  ];

  /**
   * Quick Directory Reference Data (for the Campus Directory View)
   */
  const DIRECTORY_SECTIONS = [
    {
      title: "B.Tech Academic Departments",
      badge: "SCHOOL OF ENGINEERING",
      items: [
        { name: "Computer Science & Engineering (CSE)", detail: "Block A • Floors 1–2 & Computing Suites", hours: "8:30 AM – 5:00 PM" },
        { name: "Artificial Intelligence & Data Science (AI-DS)", detail: "Block A • Smart Analytics & ML Labs", hours: "8:30 AM – 5:00 PM" },
        { name: "Cyber Security (CYS)", detail: "Block B • Network Defense & Forensics Lab", hours: "8:30 AM – 5:00 PM" },
        { name: "Electronics & Communication Engineering (ECE)", detail: "Block B • VLSI, Embedded & Robotics Labs", hours: "8:30 AM – 5:00 PM" },
        { name: "Mechanical Engineering (ME)", detail: "Block B • CAD/CAM & Manufacturing Workshop", hours: "8:30 AM – 5:00 PM" }
      ]
    },
    {
      title: "Campus Offices & Student Services",
      badge: "ADMINISTRATION",
      items: [
        { name: "Office of Controller of Examinations", detail: "Block A Ground Floor • Hall Tickets & AUMS Cell", hours: "Mon–Fri, 8:45 AM – 4:45 PM" },
        { name: "Corporate & Industry Relations (CIR)", detail: "Block A Floor 3 • Placement Training & Drives", hours: "Mon–Fri, 9:00 AM – 5:00 PM" },
        { name: "Central Library & Digital Archive", detail: "Block A East Wing • Quiet Study & IEEE Terminals", hours: "8:00 AM – 6:30 PM (9:00 PM Exams)" },
        { name: "Hostel & Mess Administration", detail: "Residential Zone • Warden Desk & Night Canteen", hours: "Office: 9:00 AM – 6:00 PM" }
      ]
    },
    {
      title: "Chennai University Bus Corridors",
      badge: "TRANSPORT OFFICE",
      items: [
        { name: "North & West Chennai Routes", detail: "Red Hills, Madhavaram, Ambattur OT, Avadi", hours: "Depart Gate: 4:30 PM / 5:45 PM" },
        { name: "Central & West Arterial Routes", detail: "Anna Nagar, Koyambedu, Porur, Poonamallee", hours: "Depart Gate: 4:30 PM / 5:45 PM" },
        { name: "South Chennai Express Corridor", detail: "Guindy, Chromepet, Tambaram, Velachery", hours: "Depart Gate: 4:30 PM" },
        { name: "Tiruvallur Town Feeder", detail: "Periyapalayam Junction & Tiruvallur Bus Stand", hours: "Depart Gate: 4:30 PM / 5:30 PM" }
      ]
    }
  ];

  /**
   * 8 Realistic Pre-Loaded Campus Updates (Covering all 5 categories)
   */
  const INITIAL_POSTS = [
    {
      id: "pulse-lab-exam-timetable",
      category: "Exams & Academics",
      urgent: true,
      refId: "AVV/CHN/COE/2026-14",
      department: "Office of Controller of Examinations",
      date: "Dec 7, 2026",
      timestamp: 1765094400000,
      locationId: "ece-robotics-labs",
      headline: "End-Semester Lab Exam Timetable Released for B.Tech Semesters I, III, V & VII",
      summary: "Practical assessments across CSE, AI-DS, Cyber Security, ECE, and Mechanical laboratories commence December 14; batch rosters live on AUMS.",
      body: [
        "The Office of Controller of Examinations at Amrita Vishwa Vidyapeetham, Chennai Campus has published the finalized end-semester practical examination timetable for all B.Tech programs (CSE, AI & Data Science, Cyber Security, ECE, and Mechanical Engineering).",
        "Assessments run from December 14 to December 19 in morning (8:45 AM – 11:45 AM) and afternoon (1:15 PM – 4:15 PM) sessions across Block A computing suites and Block B engineering laboratories.",
        "Students must bring their physical Amrita ID card, printed AUMS hall ticket, and faculty-certified lab observation record. Hardware and workshop candidates are required to wear closed-toe shoes and formal laboratory attire."
      ]
    },
    {
      id: "pulse-cir-aptitude-schedule",
      category: "Placements (CIR)",
      urgent: false,
      refId: "AVV/CHN/CIR/2026-09",
      department: "Corporate & Industry Relations (CIR)",
      date: "Dec 7, 2026",
      timestamp: 1765090800000,
      locationId: "main-auditorium",
      headline: "CIR Aptitude & Technical Assessment Schedule for Final-Year & Pre-Final Cohorts",
      summary: "Pre-placement training briefing in the Main Auditorium followed by proctored coding and domain evaluations in Block A computing labs.",
      body: [
        "Corporate & Industry Relations (CIR) has scheduled the next round of placement aptitude and technical coding assessments for eligible B.Tech students preparing for winter and spring recruitment drives.",
        "A mandatory briefing session will convene in the Main Auditorium (Block C) on Thursday, December 10 at 2:00 PM. Attendance check-in via student ID scan begins at 1:40 PM.",
        "Registered third-year internship aspirants in CSE, AI-DS, Cyber Security, and ECE are also instructed to complete their CIR resume verification before Friday noon."
      ]
    },
    {
      id: "pulse-bus-route-timings",
      category: "Circulars",
      urgent: true,
      refId: "AVV/CHN/TRN/2026-18",
      department: "Transport & Logistics Office",
      date: "Dec 7, 2026",
      timestamp: 1765087200000,
      locationId: "transport-bus-bay",
      headline: "Revised Chennai City Bus Route Timings: 5:45 PM Exam-Week Shuttles Added",
      summary: "Supplementary evening departures added for Koyambedu, Avadi, Red Hills, and Tambaram corridors from Vengal Main Gate through December 23.",
      body: [
        "To support day-scholar students attending afternoon laboratory internals and extended Central Library hours, the Transport Office has announced supplementary 5:45 PM bus departures from December 8 to December 23.",
        "Special evening buses covering Red Hills–Madhavaram, Avadi–Ambattur, Anna Nagar–Koyambedu, and Guindy–Tambaram corridors will board at the Vengal Main Gate Transport Bay alongside the standard 4:30 PM fleet.",
        "Students planning to use the 5:45 PM shuttle must register their bus pass number at the Transport Desk before 2:00 PM on the respective day. Morning pickup points and timings remain unchanged."
      ]
    },
    {
      id: "pulse-library-extended-hours",
      category: "Circulars",
      urgent: false,
      refId: "AVV/CHN/LIB/2026-07",
      department: "Central Library",
      date: "Dec 6, 2026",
      timestamp: 1765050000000,
      locationId: "central-library",
      headline: "Central Library Extended Study Hours & Intranet Question-Paper Archive Notice",
      summary: "Reading halls stay open until 9:00 PM on weekdays during exam preparation; digitized past semester papers indexed by course code.",
      body: [
        "The Central Library (Block A, East Wing) will operate extended weekday study hours from 8:00 AM to 9:00 PM between December 8 and December 23 for end-semester examination preparation.",
        "Digital terminals and the campus intranet library portal now host indexed previous-semester question papers across all B.Tech engineering branches.",
        "Students staying past 5:00 PM must scan their physical ID card at the circulation desk and observe quiet-zone rules in the individual reading bays."
      ]
    },
    {
      id: "pulse-robotics-workshop",
      category: "Culturals & Clubs",
      urgent: false,
      refId: "AVV/CHN/ECE/2026-15",
      department: "Dept. of ECE & Campus Robotics Club",
      date: "Dec 6, 2026",
      timestamp: 1765035000000,
      locationId: "ece-robotics-labs",
      headline: "Robotics & Embedded Systems Hands-On Workshop Ahead of Anokha Tech Track",
      summary: "Two-day STM32, RTOS, and autonomous rover sensor integration workshop open for first- and second-year engineering teams.",
      body: [
        "The Department of Electronics & Communication Engineering and the Campus Robotics Club are hosting a practical embedded systems and sensor-fusion workshop in the Block B Robotics Laboratory.",
        "Participants will work in pairs on STM32 microcontrollers, ultrasonic telemetry, and motor-driver calibration in preparation for upcoming inter-campus Anokha robotics tracks and winter hackathons.",
        "Seats are capped at 40 student pairs; hardware kits and ESD workbenches will be issued at the Block B lab desk upon registration."
      ]
    },
    {
      id: "pulse-sports-cricket-basketball",
      category: "Sports",
      urgent: false,
      refId: "AVV/CHN/PE/2026-11",
      department: "Dept. of Physical Education & Sports Council",
      date: "Dec 5, 2026",
      timestamp: 1764960000000,
      locationId: "sports-complex",
      headline: "Inter-Departmental Cricket & Floodlit Basketball Tournament Fixtures Released",
      summary: "Quarterfinal cricket ties at the Vengal Campus Oval and evening 5v5 basketball matches between CSE, ECE, AI-DS, and Mechanical begin this week.",
      body: [
        "The Department of Physical Education has published the match fixtures for the 2026 Inter-Departmental T15 Cricket Cup and Floodlit Basketball Championship at the West Grounds Sports Complex.",
        "Cricket matches begin at 4:00 PM daily on the Vengal Oval, while basketball court ties tip off at 6:00 PM under floodlights.",
        "Team captains must verify squad ID cards with Coach & PE staff 20 minutes before scheduled start times."
      ]
    },
    {
      id: "pulse-ieee-paper-call",
      category: "Exams & Academics",
      urgent: false,
      refId: "AVV/CHN/IEEE/2026-04",
      department: "IEEE Student Branch & Research Cell",
      date: "Dec 5, 2026",
      timestamp: 1764940000000,
      locationId: "main-academic-block",
      headline: "IEEE Student Branch Invites Undergraduate Technical Paper Submissions",
      summary: "Call for 4-page IEEE-format student research drafts in AI, Cyber Security, Embedded VLSI, and Sustainable Manufacturing.",
      body: [
        "The Amrita Chennai IEEE Student Branch invites second-, third-, and final-year undergraduates to submit original project abstracts and 4-page technical papers for the annual campus student research colloquium.",
        "Tracks align with core campus research themes across Computer Science, AI & Data Science, Cyber Security, ECE, and Mechanical Engineering. Faculty mentors will review shortlisted drafts ahead of oral presentations in Block A."
      ]
    },
    {
      id: "pulse-cultural-auditions",
      category: "Culturals & Clubs",
      urgent: false,
      refId: "AVV/CHN/CULT/2026-08",
      department: "Student Cultural Council",
      date: "Dec 4, 2026",
      timestamp: 1764860000000,
      locationId: "main-auditorium",
      headline: "Cultural Club Auditions & Stage Rehearsal Schedule Announced for Spring Showcase",
      summary: "Music, classical & contemporary dance, dramatics, and photography clubs open trial slots in the Main Auditorium foyer.",
      body: [
        "The Student Cultural Council has released rehearsal and audition slots for campus music, dance, theatre, and photography clubs preparing for the upcoming cultural showcase and inter-campus Anokha delegations.",
        "Vocal and instrumental auditions take place in the Main Auditorium green room foyer from 4:30 PM to 6:15 PM. Interested first-year students may sign up with club coordinators at the registration desk."
      ]
    }
  ];

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  const PulseStore = {
    CATEGORIES,
    CAMPUS_PLACES,
    DIRECTORY_SECTIONS,

    getPosts() {
      const stored = readStorage(STORAGE_KEYS.POSTS, null);
      if (Array.isArray(stored) && stored.length) return stored;
      const seed = structuredClone(INITIAL_POSTS);
      writeStorage(STORAGE_KEYS.POSTS, seed);
      return seed;
    },

    savePosts(posts) {
      return writeStorage(STORAGE_KEYS.POSTS, posts);
    },

    upsertPost(post) {
      const posts = this.getPosts();
      const idx = posts.findIndex((p) => p.id === post.id);
      if (idx >= 0) {
        posts[idx] = post;
      } else {
        posts.unshift(post);
      }
      this.savePosts(posts);
      return posts;
    },

    deletePost(id) {
      const posts = this.getPosts().filter((p) => p.id !== id);
      this.savePosts(posts);
      return posts;
    },

    resetDemoData() {
      const fresh = structuredClone(INITIAL_POSTS);
      this.savePosts(fresh);
      return fresh;
    },

    verifyPasscode(input) {
      return String(input || "").trim() === ADMIN_PASSCODE;
    },

    isAdmin() {
      return sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === "true";
    },

    setAdmin(flag) {
      if (flag) {
        sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, "true");
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
      }
    },

    getGeminiKey() {
      return localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || "";
    },

    setGeminiKey(key) {
      const trimmed = String(key || "").trim();
      if (trimmed) {
        localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, trimmed);
      } else {
        localStorage.removeItem(STORAGE_KEYS.GEMINI_KEY);
      }
    }
  };

  global.PulseStore = PulseStore;
})(window);
