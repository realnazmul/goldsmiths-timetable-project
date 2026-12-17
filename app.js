/* ══════════════════════════════════════════════════════════════════
   GOLDSMITHS TIMETABLE & CAMPUS WAYFINDING SYSTEM (SCIENTIA 2.0)
   • Multi-Programme & Multi-Year Group Timetable Explorer
   • Module Directory & Lecturer Teaching Schedules
   • Interactive 5-Day Weekly Grid Matrix (Desktop) & Daily Cards (Mobile)
   • Room Schedule & Live Computer Lab Availability Checker
   • Academic Horizons (Next Month, Spring Term, Academic Year 2025/26 & 2027/28)
   • Verified Campus Coordinates & Turn-by-Turn Walking Nav
   HCI Milestone 2 – Group Member: Nazmul Hossain (512191BY2 / nhoss004)
══════════════════════════════════════════════════════════════════ */

// ══════════════════════════════════════════════════════════════════
// 1. CAMPUS BUILDINGS DATABASE (Calibrated with Official Site Map)
// ══════════════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════════════
// 1. CAMPUS BUILDINGS & OFFICIAL CAFES DATABASE
//    Calibrated with Goldsmiths Accessibility Map & Official Cafes
//    Sources: gold.ac.uk/media/docs/about/Campus-Map-Accessibility.pdf
//             gold.ac.uk/staff-students/info/cafes/
// ══════════════════════════════════════════════════════════════════
const BUILDINGS = {
  // ── Core Academic & University Buildings ──
  RHB: {
    code: 'RHB',
    num: '25',
    name: 'Richard Hoggart Building',
    role: 'Main College Building (Main Entrance)',
    lat: 51.47421,
    lng: -0.03546,
    type: 'class',
    desc: 'Building 25: Historic main building of Goldsmiths facing Lewisham Way. Accessible entrance ramp on forecourt. Houses the Great Hall, Student Hub, central reception, and teaching rooms (RHB 122, 124, 137).',
    tags: ['Building 25', 'Main Entrance', 'Lewisham Way', 'Great Hall', 'HCI Lectures', 'Step-Free Ramp'],
    rooms: ['RHB 122', 'RHB 124', 'RHB 137', 'RHB 308', 'Great Hall', 'Small Hall'],
    openHours: '07:30 – 22:00',
  },
  CGB: {
    code: 'CGB',
    num: 'CGB',
    name: 'Caroline Graveson Building',
    role: 'Department of Computing Labs',
    lat: 51.47614,
    lng: -0.03862,
    type: 'class',
    desc: 'Located north of New Cross Road on Batavia Road (off Goodwood Road). Houses Computing laboratories including CGB 102 MAC Lab. Street-level accessible entrance with internal lifts.',
    tags: ['Computing Dept', 'CGB 102 MAC Lab', 'Batavia Road', 'Computer Science', 'Lift Access'],
    rooms: ['CGB 102 (MAC Lab)', 'CGB 103 (Lab)', 'CGB 201 (Research Lab)'],
    openHours: '08:30 – 21:00',
  },
  PSH: {
    code: 'PSH',
    num: '02',
    name: 'Professor Stuart Hall Building',
    role: 'Media, Comms & Cultural Studies',
    lat: 51.47255,
    lng: -0.03708,
    type: 'class',
    desc: 'Building 02: Located directly south of College Green. Modern glass-fronted building with level automatic doors, housing PSH LKJ Lecture Hall, PSH 326, Benugo café, and media labs.',
    tags: ['Building 02', 'South of College Green', 'Lecture Theatres', 'Media Labs', 'Benugo Café', 'Level Access'],
    rooms: ['PSH 326', 'PSH LKJ Lecture Hall', 'PSH 302', 'PSH 101'],
    openHours: '08:00 – 21:30',
  },
  LIB: {
    code: 'LIB',
    num: 'LIB',
    name: 'Rutherford Building and Library',
    role: 'Main University Library',
    lat: 51.47519,
    lng: -0.03619,
    type: 'study',
    desc: 'Main university library on Lewisham Way / Dixon Road. Features multi-floor silent study zones, group study pods, book collections, 24/7 term-time study areas, and Benugo Espresso Bar on ground floor left.',
    tags: ['Lewisham Way & Dixon Rd', '24/7 Study', 'Silent Zones', 'Group Study', 'Benugo Espresso', 'Wheelchair Lift'],
    rooms: ['Library Silent Zone (Fl 2)', 'Group Pods (Ground Fl)', 'Rutherford Study Suite'],
    openHours: '24 Hours (Term Time)',
  },
  BEN: {
    code: 'BEN',
    num: 'BEN',
    name: 'Ben Pimlott Building',
    role: 'Art & Design Studios',
    lat: 51.47469,
    lng: -0.03769,
    type: 'study',
    desc: 'Located on Laurie Grove (north of College Green). Striking architectural spire building containing visual arts studios, workshops, and quiet mezzanine study spaces. Accessible entrance on Laurie Grove.',
    tags: ['Laurie Grove', 'Art & Design Studios', 'Quiet Mezzanine Study', 'Accessible Entrance'],
    rooms: ['BPB Studio Floor 4', 'Open Mezzanine Study'],
    openHours: '08:30 – 20:00',
  },
  WHITEHEAD: {
    code: 'WH',
    num: 'WH',
    name: 'Whitehead Building & Ian Gulland Theatre',
    role: 'Ian Gulland Lecture Theatre & Psychology',
    lat: 51.47349,
    lng: -0.03744,
    type: 'class',
    desc: 'Located at the northwest corner of College Green. Houses the Ian Gulland Lecture Theatre and Department of Psychology. Accessible ramp entrance from the Laurie Grove / College Green walkway.',
    tags: ['Ian Gulland Lecture Theatre', 'College Green Northwest', 'Psychology Labs', 'Ramp Access'],
    rooms: ['Ian Gulland Lecture Theatre', 'Whitehead Seminar Rooms'],
    openHours: '08:30 – 20:00',
  },
  GWT: {
    code: 'GWT',
    num: 'GWT',
    name: 'George Wood Theatre',
    role: 'Performing Arts Theatre',
    lat: 51.47411,
    lng: -0.03653,
    type: 'class',
    desc: 'Attached to the west side of Richard Hoggart Building, facing The Quad courtyard. Performance studios and main theatre stage.',
    tags: ['The Quad West', 'Theatre & Acting Studios', 'Step-Free Access'],
    rooms: ['Main Stage', 'Studio Theatre'],
    openHours: '09:00 – 20:00',
  },
  LAURIE_BATHS: {
    code: 'LAURIE_BATHS',
    num: 'CCA',
    name: 'Laurie Grove Baths & Goldsmiths CCA',
    role: 'Exhibitions, Studios & sly-tone café',
    lat: 51.47505,
    lng: -0.03745,
    type: 'study',
    desc: 'Historic former public baths on Laurie Grove, now housing Goldsmiths Centre for Contemporary Art (CCA), creative studio spaces, and sly-tone café on St James’s side.',
    tags: ['Laurie Grove', 'Goldsmiths CCA', 'Art Studios', 'sly-tone café'],
    rooms: ['CCA Galleries', 'Laurie Grove Studios'],
    openHours: '10:00 – 18:00',
  },
  SU: {
    code: 'SU',
    num: 'SU',
    name: "Students' Union Building",
    role: 'SU Social Space, Bar & Student Lounge',
    lat: 51.47439,
    lng: -0.03609,
    type: 'study',
    desc: "Located on Dixon Road next to Margaret McMillan Building. Student Union advice centre, student lounge, and social spaces. Accessible ramp on Dixon Road.",
    tags: ['Dixon Road', 'Student Lounge', 'Social Area', 'Advice Centre', 'Accessible Ramp'],
    rooms: ['SU Social Lounge', 'SU Meeting Room'],
    openHours: '08:30 – 23:00',
  },

  // ── Official Campus Cafés & Food (https://www.gold.ac.uk/staff-students/info/cafes/) ──
  CAFE_35: {
    code: 'C35',
    num: 'RHB',
    name: 'Café Thirty-Five',
    role: 'RHB Ground Floor (Costa Coffee & Fresh Food)',
    lat: 51.47443,
    lng: -0.03556,
    type: 'food',
    desc: 'Official Goldsmiths café on the ground floor of Richard Hoggart Building (on the right as you enter from Lewisham Way). Serves Costa Coffee, artisan baguettes, wraps, fresh salads, breakfast rolls, pastries, and cakes.',
    tags: ['Costa Coffee', 'Sandwiches & Salads', 'Pastries', 'RHB Ground Floor', 'Wheelchair Accessible'],
    rooms: ['Café Thirty-Five Seating'],
    openHours: 'Mon–Fri 08:30 – 18:00 (Term) / 08:30 – 16:00 (Vacation)',
  },
  REFECTORY: {
    code: 'REF',
    num: 'RHB',
    name: 'The Refectory',
    role: 'Central Campus Dining Hall (Hot Lunches)',
    lat: 51.47398,
    lng: -0.03578,
    type: 'food',
    desc: 'Main university canteen located in the center of Richard Hoggart Building overlooking The Quad courtyard. Serves hot daily chef specials, soups, jacket potatoes, vegetarian & halal meal deals.',
    tags: ['Hot Lunch', 'Daily Specials', 'The Quad Courtyard', 'Vegetarian & Halal'],
    rooms: ['Refectory Dining Hall'],
    openHours: 'Mon–Fri 12:00 – 14:30 (Term time)',
  },
  CAFE_LIB: {
    code: 'CLB',
    num: 'LIB',
    name: 'Benugo Espresso Bar at the Library',
    role: 'Library Ground Floor (Benugo Coffee & 24/7 Snacks)',
    lat: 51.47515,
    lng: -0.03612,
    type: 'food',
    desc: 'Located on the ground floor on the left inside Rutherford Building and Library. Serves specialty Benugo coffee, teas, sweet treats, with 24/7 smart fridges and self-service coffee machines for study breaks.',
    tags: ['Benugo Coffee', 'Library Study Drinks', '24/7 Smart Fridges', 'Pastries'],
    rooms: ['Library Espresso Bar'],
    openHours: 'Mon–Fri 10:00 – 17:00 (Smart fridges 24/7)',
  },
  CAFE_PSH: {
    code: 'CPS',
    num: 'PSH',
    name: 'Benugo at Professor Stuart Hall Building',
    role: 'PSH Ground Floor (Shawarma Flatbreads & Coffee)',
    lat: 51.47259,
    lng: -0.03702,
    type: 'food',
    desc: 'Ground floor café in Professor Stuart Hall Building with bright indoor seating looking onto College Green. Serves breakfast porridge and pastries, lunchtime hot shawarma flatbreads, soups, and Benugo espresso.',
    tags: ['Benugo Coffee', 'Hot Shawarma', 'College Green Views', 'Indoor Seating'],
    rooms: ['PSH Benugo Seating'],
    openHours: 'Mon–Fri 09:00 – 16:00 (Term time)',
  },
  CAFE_SU: {
    code: 'CSU',
    num: 'SU',
    name: "Students' Union Café & Bar",
    role: 'SU Building (Fairtrade Coffee, Toasties & Bar)',
    lat: 51.47453,
    lng: -0.03610,
    type: 'food',
    desc: "Located in the Students' Union Building on Dixon Road (1st floor). A vibrant social space serving Fairtrade coffee, toasties, snacks from London suppliers (Simply Lunch, Galeta), extensive vegan options, and a licensed evening bar with pool tables.",
    tags: ['SU Social Hub', 'Fairtrade Coffee', 'Toasties', 'Licensed Bar', 'Vegan Friendly', 'Pool Tables'],
    rooms: ['SU Café & Lounge'],
    openHours: 'Mon–Fri 08:30 – 17:30 (Café) / Bar Open Late',
  },
  CAFE_CCA: {
    code: 'CCA',
    num: 'CCA',
    name: 'sly-tone café at Goldsmiths CCA',
    role: 'Goldsmiths CCA (Specialty Coffee & Artisan Bakes)',
    lat: 51.47499,
    lng: -0.03752,
    type: 'food',
    desc: 'Located at the rear of the Goldsmiths Centre for Contemporary Art on St James\'s (Laurie Grove Baths). Serves specialty third-wave coffee from local roastery Elsewhere, artisan bakes, sourdough sandwiches, and fresh lunch bowls.',
    tags: ['Specialty Coffee', 'Goldsmiths CCA', 'Artisan Bakes', 'St James\'s Patio'],
    rooms: ['CCA Café & Courtyard'],
    openHours: 'Mon–Fri 08:30 – 16:00 (Exhibitions Wed–Sun 10:00 – 18:00)',
  },
};

// Available study spaces for gap optimization
const STUDY_SPACES_DATA = [
  { room: 'PSH 302 Seminar Room', building: BUILDINGS.PSH, capacity: 22, features: ['Desks', 'Whiteboards', 'WiFi', 'Power Sockets'] },
  { room: 'RHB 137 Quiet Study', building: BUILDINGS.RHB, capacity: 18, features: ['Silent Study', 'Natural Light', 'Power Sockets'] },
  { room: 'Library Silent Zone (Fl 2)', building: BUILDINGS.LIB, capacity: 55, features: ['Silent Zone', 'High Speed WiFi', '24/7 Access'] },
  { room: 'CGB 103 Breakout Lab', building: BUILDINGS.CGB, capacity: 20, features: ['Mac Computers', 'Dual Monitors', 'Dev Tools'] },
  { room: 'Ben Pimlott Mezzanine', building: BUILDINGS.BEN, capacity: 30, features: ['Laurie Grove', 'Quiet Study', 'Natural Light'] },
  { room: 'RHB 308 Discussion Room', building: BUILDINGS.RHB, capacity: 14, features: ['Group Tables', 'Screen Share', 'WiFi'] },
];

// ══════════════════════════════════════════════════════════════════
// 2. TIMETABLE SCHEDULE DATABASE
//    Calibrated with official Scientia Timetable (512191BY2)
// ══════════════════════════════════════════════════════════════════
const TIMETABLE_DATA = {
  // Nazmul's actual cohort: BSc Computer Science Year 2 (Autumn 2026/27 Week 14)
  'my': {
    title: 'NAZMUL HOSSAIN (512191BY2)',
    subtitle: 'BSc Computer Science Year 2 · Autumn Term 2026/27',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '09:00', end: '11:00', type: 'lecture',
          title: 'UNDERSTANDING CREATIVITY: FROM CREATIVE THOUGHT TO ACTION AND IMPACT',
          code: 'IS52027A/AUT/LEC/01', tutor: 'MORGAN, Henry',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–12, 14–18'
        },
        { isGap: true, start: '11:00', end: '17:00', label: 'Independent Study / Coursework Time' }
      ],
      tue: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'OBJECT ORIENTED PROGRAMMING',
          code: 'IS52059B/AUT/LEC/01', tutor: 'PUTNAM, Lance',
          room: 'PSH LKJ', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–12, 14–18'
        },
        { isGap: true, start: '13:00', end: '16:00', label: '3-Hour Lab Gap' },
        {
          start: '16:00', end: '18:00', type: 'lab',
          title: 'OBJECT ORIENTED PROGRAMMING',
          code: 'IS52059B/AUT/LAB/01', tutor: 'PUTNAM, Lance; UNAL, Alperen',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–12, 14–18'
        }
      ],
      wed: [],
      thu: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'DATA PROGRAMMING FOR ARTIFICIAL INTELLIGENCE',
          code: 'IS52061A/AUT/LEC/01', tutor: 'RAVIKUMAR THATTAI, Prashanth',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–12, 14–18'
        },
        {
          start: '12:00', end: '13:00', type: 'lab',
          title: 'DATA PROGRAMMING FOR ARTIFICIAL INTELLIGENCE',
          code: 'IS52061A/AUT/LAB/01', tutor: 'UNAL, Alperen; RAVIKUMAR THATTAI, Prashanth; MALLA, Jo',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 9–12, 14–18'
        },
        { isGap: true, start: '13:00', end: '15:00', label: '2-Hour Campus Break (RHB Walk)' },
        {
          start: '15:00', end: '17:00', type: 'lecture',
          title: 'HUMAN-COMPUTER INTERACTION: THEORY, PRACTICE AND APPLICATION',
          code: 'IS52046B/IS53034C/AUT/LEC/01', tutor: 'MILLS, Gregory',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–12, 14–18'
        },
        {
          start: '17:00', end: '18:30', type: 'seminar',
          title: 'HUMAN-COMPUTER INTERACTION: THEORY, PRACTICE AND APPLICATION / INTERACTION DESIGN',
          code: 'IS52046B/IS53034C/AUT/SEM/01', tutor: 'LI, Cassie; MILLS, Gregory',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 14–18'
        }
      ],
      fri: [
        {
          start: '09:00', end: '11:00', type: 'lab',
          title: 'SOFTWARE DEVELOPMENT AND DESIGN',
          code: 'IS52060B/AUT/LAB/01', tutor: 'HUSSAIN, Sadam; MALLA, Jo; McGRATH, Sean',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 9–12, 14–18'
        },
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'SOFTWARE DEVELOPMENT AND DESIGN',
          code: 'IS52060B/AUT/LEC/01', tutor: 'McGRATH, Sean',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–9, 11–12, 14–16, 18'
        }
      ]
    }
  },

  // Year 1 (Freshers): BSc Computer Science
  'bsc_cs_y1': {
    title: 'BSc Computer Science (Year 1 - Freshers)',
    subtitle: 'Autumn Term 2026/27 · Level 4 Programme of Study',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'INTRODUCTION TO COMPUTER PROGRAMMING (JAVA)',
          code: 'IS51001B/AUT/LEC/01', tutor: 'JENKINS, Sarah',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        },
        {
          start: '13:00', end: '16:00', type: 'lab',
          title: 'JAVA PROGRAMMING PRACTICAL WORKSHOP',
          code: 'IS51001B/AUT/LAB/01', tutor: 'TEACHING FELLOWS',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      tue: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'COMPUTING FOUNDATIONS: ARCHITECTURE & LOGIC',
          code: 'IS51003A/AUT/LEC/01', tutor: 'HOWARD, David',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      wed: [
        {
          start: '14:00', end: '16:00', type: 'seminar',
          title: 'STUDY SKILLS & COMPUTATIONAL PROBLEM SOLVING',
          code: 'IS51004B/AUT/SEM/01', tutor: 'ACADEMIC SKILLS TUTORS',
          room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      thu: [
        {
          start: '09:30', end: '12:00', type: 'lecture',
          title: 'NUMERICAL MATHEMATICS FOR COMPUTING & DISCRETE STRUCTURES',
          code: 'IS51008C/AUT/LEC/01', tutor: 'THORNE, Aris',
          room: 'RHB 124', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      fri: [
        {
          start: '11:00', end: '14:00', type: 'lab',
          title: 'WEB PROGRAMMING & INTERACTIVE WEB STANDARDS',
          code: 'IS51009B/AUT/LAB/01', tutor: 'RIVERA, Alex',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  // Year 3 (Final Year): BSc Computer Science
  'bsc_cs_y3': {
    title: 'BSc Computer Science (Year 3 - Final Year)',
    subtitle: 'Autumn Term 2026/27 · Level 6 Advanced Modules',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '10:00', end: '13:00', type: 'lecture',
          title: 'ADVANCED ARTIFICIAL INTELLIGENCE & DEEP LEARNING',
          code: 'IS53021A/AUT/LEC/01', tutor: 'ROSTOVA, Elena',
          room: 'PSH LKJ', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      tue: [
        {
          start: '14:00', end: '17:00', type: 'lab',
          title: 'CYBERSECURITY, APPLIED CRYPTOGRAPHY & ETHICAL HACKING',
          code: 'IS53042B/AUT/LAB/01', tutor: 'VANCE, Mark',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      wed: [
        {
          start: '11:00', end: '13:00', type: 'seminar',
          title: 'BSC FINAL YEAR PROJECT (DISSERTATION) CLINIC',
          code: 'IS53099P/AUT/CLINIC', tutor: 'PROJECT CONVENORS',
          room: 'RHB 308', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      thu: [
        {
          start: '13:00', end: '16:00', type: 'lab',
          title: 'EXTENDED REALITY, SPATIAL AUDIO & INTERACTION DESIGN',
          code: 'IS53034C/AUT/LAB/01', tutor: 'MILLS, Gregory; TECH TEAM',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      fri: [
        {
          start: '10:00', end: '13:00', type: 'lecture',
          title: 'ADVANCED GRAPHICS & REAL-TIME SHADERS',
          code: 'IS53055A/AUT/LEC/01', tutor: 'PUTNAM, Lance',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  // Creative Computing (Year 2)
  'bsc_cc_y2': {
    title: 'BSc Creative Computing (Year 2)',
    subtitle: 'Autumn Term 2026/27 · Department of Computing',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '09:00', end: '11:00', type: 'lecture',
          title: 'UNDERSTANDING CREATIVITY: FROM CREATIVE THOUGHT TO ACTION AND IMPACT',
          code: 'IS52027A/AUT/LEC/01', tutor: 'MORGAN, Henry',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      tue: [
        {
          start: '14:00', end: '17:00', type: 'lab',
          title: 'CREATIVE CODING IN OPENFRAMEWORKS & C++',
          code: 'IS52033B/AUT/LAB/01', tutor: 'PUTNAM, Lance',
          room: 'CGB 103 Breakout Lab', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      wed: [],
      thu: [
        {
          start: '15:00', end: '17:00', type: 'lecture',
          title: 'HUMAN-COMPUTER INTERACTION: THEORY, PRACTICE AND APPLICATION',
          code: 'IS52046B/AUT/LEC/01', tutor: 'MILLS, Gregory',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      fri: [
        {
          start: '10:00', end: '13:00', type: 'seminar',
          title: 'AUDIOVISUAL INTERACTION & GENERATIVE COMPUTING',
          code: 'IS52055A/AUT/SEM/01', tutor: 'GUEST ARTISTS',
          room: 'BEN Studio Floor 4', building: 'Ben Pimlott Building', bldgCode: 'BEN',
          lat: 51.47451, lng: -0.03757, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  // MSc Data Science & AI
  'msc_ds_y1': {
    title: 'MSc Data Science & Artificial Intelligence',
    subtitle: 'Autumn Term 2026/27 · Postgraduate Programme',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '13:00', end: '16:00', type: 'lecture',
          title: 'APPLIED MACHINE LEARNING & STATISTICAL MODELLING',
          code: 'IS71044A/AUT/LEC/01', tutor: 'RAVIKUMAR THATTAI, Prashanth',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      tue: [],
      wed: [
        {
          start: '10:00', end: '13:00', type: 'lab',
          title: 'DATA ENGINEERING, SPARK & BIG DATA PIPELINES',
          code: 'IS71060B/AUT/LAB/01', tutor: 'DATA FELLOWS',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      thu: [
        {
          start: '14:00', end: '17:00', type: 'seminar',
          title: 'RESEARCH METHODS & AI ETHICS SEMINAR',
          code: 'IS71099A/AUT/SEM/01', tutor: 'MILLS, Gregory',
          room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      fri: []
    }
  },

  // Anthropology (from legacy screenshots Image 3 & 4)
  'ba_anthro_y1': {
    title: 'FT BA ANTHROPOLOGY (Year 1)',
    subtitle: 'Autumn Term 2026/27 · Department of Anthropology',
    dept: 'Anthropology',
    schedule: {
      mon: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'WAYS INTO ANTHROPOLOGY',
          code: 'AN50004B/AUT/LEC/01', tutor: 'ANTHROPOLOGY STAFF',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      tue: [
        {
          start: '14:00', end: '16:00', type: 'seminar',
          title: 'WAYS INTO ANTHROPOLOGY SEMINAR GROUP A',
          code: 'AN50004B/AUT/SEM/01', tutor: 'ANTHROPOLOGY TUTORS',
          room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      wed: [],
      thu: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'CONTEMPORARY ISSUES IN ANTHROPOLOGY',
          code: 'AN50005B/AUT/LEC/01', tutor: 'STAFF',
          room: 'PSH LKJ', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      fri: []
    }
  },

  'ba_anthro_y2': {
    title: 'FT BA ANTHROPOLOGY (Year 2)',
    subtitle: 'Autumn Term 2026/27 · Department of Anthropology',
    dept: 'Anthropology',
    schedule: {
      mon: [],
      tue: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'APPROACHES TO CONTEMPORARY ANTHROPOLOGY',
          code: 'AN51001B/AUT/LEC/01', tutor: 'STAFF',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      wed: [
        {
          start: '14:00', end: '16:00', type: 'seminar',
          title: 'ETHNOGRAPHY IN ACTION: FIELD RESEARCH CLINIC',
          code: 'AN50008C/AUT/SEM/01', tutor: 'STAFF',
          room: 'RHB 124', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      thu: [],
      fri: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'ANTHROPOLOGICAL METHODS & THEORY',
          code: 'AN51003A/AUT/LEC/01', tutor: 'STAFF',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  'ba_acting_y1': {
    title: 'FT BA ACTING AND PERFORMANCE MAKING (Year 1)',
    subtitle: 'Autumn Term 2026/27 · Department of Theatre & Performance',
    dept: 'Theatre',
    schedule: {
      mon: [
        {
          start: '09:30', end: '12:30', type: 'lab',
          title: 'VOICE, MOVEMENT & EMBODIED ACTING STUDIO',
          code: 'TH51002A/AUT/PRA/01', tutor: 'PERFORMANCE DIRECTORS',
          room: 'GWT Main Stage', building: 'George Wood Theatre', bldgCode: 'GWT',
          lat: 51.47400, lng: -0.03612, weeks: 'Weeks 8–18'
        }
      ],
      tue: [
        {
          start: '14:00', end: '17:00', type: 'seminar',
          title: 'DRAMATURGY & THEATRE HISTORIES',
          code: 'TH51005B/AUT/SEM/01', tutor: 'DRAMATURGS',
          room: 'RHB 124', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ],
      wed: [],
      thu: [
        {
          start: '10:00', end: '13:00', type: 'lab',
          title: 'COLLABORATIVE PERFORMANCE LAB',
          code: 'TH51009C/AUT/PRA/01', tutor: 'THEATRE FELLOWS',
          room: 'GWT Main Stage', building: 'George Wood Theatre', bldgCode: 'GWT',
          lat: 51.47400, lng: -0.03612, weeks: 'Weeks 8–18'
        }
      ],
      fri: []
    }
  },

  // Spring Term 2027 (Next Term Horizon Preview)
  'spring': {
    title: 'BSc Computer Science · Spring Term 2027 Preview',
    subtitle: 'Term 2: January – March 2027 (Weeks 20–30)',
    dept: 'Computing',
    schedule: {
      mon: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'MOBILE ARCHITECTURE & CROSS-PLATFORM ENGINEERING',
          code: 'IS52044B/SPR/LEC/01', tutor: 'McGRATH, Sean',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 20–30'
        }
      ],
      tue: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'ALGORITHMS, DATA STRUCTURES & COMPLEXITY THEORY',
          code: 'IS52012A/SPR/LEC/01', tutor: 'RAVIKUMAR THATTAI, Prashanth',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 20–30'
        },
        {
          start: '14:00', end: '17:00', type: 'lab',
          title: 'ALGORITHMS IMPLEMENTATION & BENCHMARKING LAB',
          code: 'IS52012A/SPR/LAB/01', tutor: 'COMPUTING LAB DEMONSTRATORS',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 20–30'
        }
      ],
      wed: [],
      thu: [
        {
          start: '14:00', end: '17:00', type: 'lab',
          title: 'CLOUD SYSTEMS, MICROSERVICES & CONTAINERIZED APIS',
          code: 'IS52077B/SPR/LAB/01', tutor: 'UNAL, Alperen',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 20–30'
        }
      ],
      fri: [
        {
          start: '11:00', end: '14:00', type: 'seminar',
          title: 'INTERACTION DESIGN STUDIO & USER RESEARCH PORTFOLIO',
          code: 'IS52034C/SPR/SEM/01', tutor: 'MILLS, Gregory',
          room: 'RHB 124', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 20–30'
        }
      ]
    }
  }
};

// Lecturer-specific teaching schedules
const LECTURER_SCHEDULES = {
  mills: {
    name: 'Dr. Gregory Mills',
    dept: 'Computing / HCI',
    title: 'Dr. Gregory Mills · Teaching Timetable',
    subtitle: 'Human-Computer Interaction & Interaction Design Modules',
    schedule: {
      mon: [],
      tue: [
        {
          start: '14:00', end: '16:00', type: 'seminar',
          title: 'POSTGRADUATE HCI RESEARCH SEMINAR',
          code: 'IS71002A/AUT/SEM/01', tutor: 'MILLS, Gregory',
          room: 'PSH 302', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ],
      wed: [
        {
          start: '10:00', end: '12:00', type: 'seminar',
          title: 'HCI DISSERTATION & DESIGN CLINIC (OFFICE HOURS)',
          code: 'DROP-IN/OFFICE-HOURS', tutor: 'MILLS, Gregory',
          room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'All Term'
        }
      ],
      thu: [
        {
          start: '15:00', end: '17:00', type: 'lecture',
          title: 'HUMAN-COMPUTER INTERACTION: THEORY, PRACTICE AND APPLICATION',
          code: 'IS52046B/IS53034C/AUT/LEC/01', tutor: 'MILLS, Gregory',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–12, 14–18'
        },
        {
          start: '17:00', end: '18:30', type: 'seminar',
          title: 'HUMAN-COMPUTER INTERACTION: THEORY, PRACTICE AND APPLICATION / INTERACTION DESIGN',
          code: 'IS52046B/IS53034C/AUT/SEM/01', tutor: 'LI, Cassie; MILLS, Gregory',
          room: 'RHB 122', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 14–18'
        }
      ],
      fri: [
        {
          start: '11:00', end: '13:00', type: 'seminar',
          title: 'UNDERGRADUATE PROJECT SUPERVISION GROUP B',
          code: 'IS53099P/TUTORIAL', tutor: 'MILLS, Gregory',
          room: 'RHB 124', building: 'Richard Hoggart Building', bldgCode: 'RHB',
          lat: 51.47405, lng: -0.03550, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  putnam: {
    name: 'Lance Putnam',
    dept: 'Computing / OOP',
    title: 'Lance Putnam · Teaching Timetable',
    subtitle: 'Object-Oriented Programming & Advanced Graphics',
    schedule: {
      mon: [],
      tue: [
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'OBJECT ORIENTED PROGRAMMING',
          code: 'IS52059B/AUT/LEC/01', tutor: 'PUTNAM, Lance',
          room: 'PSH LKJ', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–12, 14–18'
        },
        {
          start: '16:00', end: '18:00', type: 'lab',
          title: 'OBJECT ORIENTED PROGRAMMING',
          code: 'IS52059B/AUT/LAB/01', tutor: 'PUTNAM, Lance; UNAL, Alperen',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–12, 14–18'
        }
      ],
      wed: [
        {
          start: '14:00', end: '16:00', type: 'seminar',
          title: 'CREATIVE AUDIO & C++ CODING CLINIC',
          code: 'IS52059B/DROP-IN', tutor: 'PUTNAM, Lance',
          room: 'CGB 103 Breakout Lab', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–18'
        }
      ],
      thu: [],
      fri: [
        {
          start: '10:00', end: '13:00', type: 'lecture',
          title: 'ADVANCED GRAPHICS & REAL-TIME SHADERS',
          code: 'IS53055A/AUT/LEC/01', tutor: 'PUTNAM, Lance',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–18'
        }
      ]
    }
  },

  ravikumar: {
    name: 'Dr. Prashanth Ravikumar Thattai',
    dept: 'Computing / AI',
    title: 'Dr. Prashanth Ravikumar · Teaching Timetable',
    subtitle: 'Data Programming for AI & Machine Learning',
    schedule: {
      mon: [],
      tue: [],
      wed: [],
      thu: [
        {
          start: '10:00', end: '12:00', type: 'lecture',
          title: 'DATA PROGRAMMING FOR ARTIFICIAL INTELLIGENCE',
          code: 'IS52061A/AUT/LEC/01', tutor: 'RAVIKUMAR THATTAI, Prashanth',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–12, 14–18'
        },
        {
          start: '12:00', end: '13:00', type: 'lab',
          title: 'DATA PROGRAMMING FOR ARTIFICIAL INTELLIGENCE',
          code: 'IS52061A/AUT/LAB/01', tutor: 'UNAL, Alperen; RAVIKUMAR THATTAI, Prashanth; MALLA, Jo',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 9–12, 14–18'
        }
      ],
      fri: []
    }
  },

  mcgrath: {
    name: 'Sean McGrath',
    dept: 'Computing / Software Engineering',
    title: 'Sean McGrath · Teaching Timetable',
    subtitle: 'Software Development & Architecture Modules',
    schedule: {
      mon: [],
      tue: [],
      wed: [],
      thu: [],
      fri: [
        {
          start: '09:00', end: '11:00', type: 'lab',
          title: 'SOFTWARE DEVELOPMENT AND DESIGN',
          code: 'IS52060B/AUT/LAB/01', tutor: 'HUSSAIN, Sadam; MALLA, Jo; McGRATH, Sean',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 9–12, 14–18'
        },
        {
          start: '11:00', end: '13:00', type: 'lecture',
          title: 'SOFTWARE DEVELOPMENT AND DESIGN',
          code: 'IS52060B/AUT/LEC/01', tutor: 'McGRATH, Sean',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–9, 11–12, 14–16, 18'
        }
      ]
    }
  },

  morgan: {
    name: 'Henry Morgan',
    dept: 'Institute for Creative & Cultural Entrepreneurship (ICCE)',
    title: 'Henry Morgan · Teaching Timetable',
    subtitle: 'Understanding Creativity Modules',
    schedule: {
      mon: [
        {
          start: '09:00', end: '11:00', type: 'lecture',
          title: 'UNDERSTANDING CREATIVITY: FROM CREATIVE THOUGHT TO ACTION AND IMPACT',
          code: 'IS52027A/AUT/LEC/01', tutor: 'MORGAN, Henry',
          room: 'PSH 326', building: 'Professor Stuart Hall Building', bldgCode: 'PSH',
          lat: 51.47280, lng: -0.03695, weeks: 'Weeks 8–12, 14–18'
        }
      ],
      tue: [], wed: [], thu: [], fri: []
    }
  },

  unal: {
    name: 'Alperen Unal',
    dept: 'Computing / Lab Demonstrator',
    title: 'Alperen Unal · Laboratory Demonstrator Schedule',
    subtitle: 'AI, Data Programming & OOP Labs',
    schedule: {
      mon: [],
      tue: [
        {
          start: '16:00', end: '18:00', type: 'lab',
          title: 'OBJECT ORIENTED PROGRAMMING LABORATORY',
          code: 'IS52059B/AUT/LAB/01', tutor: 'PUTNAM, Lance; UNAL, Alperen',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 8–12, 14–18'
        }
      ],
      wed: [],
      thu: [
        {
          start: '12:00', end: '13:00', type: 'lab',
          title: 'DATA PROGRAMMING FOR AI LABORATORY',
          code: 'IS52061A/AUT/LAB/01', tutor: 'UNAL, Alperen; RAVIKUMAR THATTAI, Prashanth; MALLA, Jo',
          room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB',
          lat: 51.47635, lng: -0.03875, weeks: 'Weeks 9–12, 14–18'
        }
      ],
      fri: []
    }
  }
};

// Room Schedules & Free Availability
const ROOM_SCHEDULES_DATA = {
  CGB102: {
    name: 'CGB 102 - MAC Lab - Comp',
    building: BUILDINGS.CGB,
    liveStatus: '🟢 FREE NOW (until 09:00 tomorrow)',
    isFreeNow: true,
    desc: 'Main Computer Science laboratory with iMac workstations, dual-boot Linux/macOS, dev environments and GPU acceleration.',
    schedule: {
      mon: [
        { start: '13:00', end: '16:00', type: 'lab', title: 'Year 1 Java Programming Workshop', code: 'IS51001B', tutor: 'Teaching Fellows', room: 'CGB 102' }
      ],
      tue: [
        { start: '14:00', end: '16:00', type: 'lab', title: 'Year 3 Cybersecurity Practical', code: 'IS53042B', tutor: 'Dr. Mark Vance', room: 'CGB 102' },
        { start: '16:00', end: '18:00', type: 'lab', title: 'Year 2 OOP Practical Lab', code: 'IS52059B', tutor: 'Lance Putnam; Alperen Unal', room: 'CGB 102' }
      ],
      wed: [
        { start: '10:00', end: '13:00', type: 'lab', title: 'MSc Data Engineering Lab', code: 'IS71060B', tutor: 'Data Fellows', room: 'CGB 102' }
      ],
      thu: [
        { start: '10:00', end: '12:00', type: 'lecture', title: 'Data Programming for AI Lecture', code: 'IS52061A', tutor: 'Dr. Prashanth Ravikumar', room: 'CGB 102' },
        { start: '12:00', end: '13:00', type: 'lab', title: 'Data Programming for AI Practical', code: 'IS52061A', tutor: 'Alperen Unal; Jo Malla', room: 'CGB 102' },
        { start: '13:00', end: '16:00', type: 'lab', title: 'Year 3 XR & Spatial Audio Lab', code: 'IS53034C', tutor: 'Dr. Gregory Mills', room: 'CGB 102' }
      ],
      fri: [
        { start: '09:00', end: '11:00', type: 'lab', title: 'Software Development & Design Lab', code: 'IS52060B', tutor: 'Sadam Hussain; Sean McGrath', room: 'CGB 102' },
        { start: '11:00', end: '13:00', type: 'lecture', title: 'Software Development Architecture', code: 'IS52060B', tutor: 'Sean McGrath', room: 'CGB 102' }
      ]
    }
  },

  RHB122: {
    name: 'RHB 122 - Main Lecture Theatre',
    building: BUILDINGS.RHB,
    liveStatus: '🔴 IN USE: HCI Lecture (15:00–17:00)',
    isFreeNow: false,
    desc: 'First floor lecture room in Richard Hoggart Building, tiered seating with projector & AV recording facilities.',
    schedule: {
      mon: [
        { start: '10:00', end: '12:00', type: 'lecture', title: 'Year 1 Java Fundamentals', code: 'IS51001B', tutor: 'Dr. Sarah Jenkins', room: 'RHB 122' },
        { start: '13:00', end: '15:00', type: 'lecture', title: 'Ways into Anthropology', code: 'AN50004B', tutor: 'Anthropology Staff', room: 'RHB 122' }
      ],
      tue: [],
      wed: [],
      thu: [
        { start: '15:00', end: '17:00', type: 'lecture', title: 'Human-Computer Interaction Lecture', code: 'IS52046B', tutor: 'Dr. Gregory Mills', room: 'RHB 122' },
        { start: '17:00', end: '18:30', type: 'seminar', title: 'HCI Interaction Design Seminar', code: 'IS52046B', tutor: 'Cassie Li; Dr. Gregory Mills', room: 'RHB 122' }
      ],
      fri: [
        { start: '11:00', end: '13:00', type: 'lecture', title: 'Anthropological Methods & Theory', code: 'AN51003A', tutor: 'Staff', room: 'RHB 122' }
      ]
    }
  },

  RHB124: {
    name: 'RHB 124 - Seminar Room',
    building: BUILDINGS.RHB,
    liveStatus: '🟢 FREE NOW (until 14:00)',
    isFreeNow: true,
    desc: 'First floor seminar room in Richard Hoggart Building, flexible desks with whiteboard & screen share.',
    schedule: {
      mon: [],
      tue: [
        { start: '14:00', end: '17:00', type: 'seminar', title: 'Theatre Dramaturgy Seminar', code: 'TH51005B', tutor: 'Dramaturgs', room: 'RHB 124' }
      ],
      wed: [
        { start: '14:00', end: '16:00', type: 'seminar', title: 'Ethnography in Action Clinic', code: 'AN50008C', tutor: 'Staff', room: 'RHB 124' }
      ],
      thu: [
        { start: '09:30', end: '12:00', type: 'lecture', title: 'Discrete Mathematics', code: 'IS51008C', tutor: 'Dr. Aris Thorne', room: 'RHB 124' }
      ],
      fri: [
        { start: '11:00', end: '13:00', type: 'seminar', title: 'UG Final Project Supervision Group B', code: 'IS53099P', tutor: 'Dr. Gregory Mills', room: 'RHB 124' }
      ]
    }
  },

  PSHLKJ: {
    name: 'PSH LKJ - Large Lecture Hall',
    building: BUILDINGS.PSH,
    liveStatus: '🟢 FREE NOW (until 18:00)',
    isFreeNow: true,
    desc: 'Ground floor main lecture auditorium in Professor Stuart Hall Building with dual HD projectors and surround sound.',
    schedule: {
      mon: [
        { start: '10:00', end: '13:00', type: 'lecture', title: 'Advanced AI & Deep Learning', code: 'IS53021A', tutor: 'Prof. Elena Rostova', room: 'PSH LKJ' }
      ],
      tue: [
        { start: '11:00', end: '13:00', type: 'lecture', title: 'Object-Oriented Programming', code: 'IS52059B', tutor: 'Lance Putnam', room: 'PSH LKJ' }
      ],
      wed: [],
      thu: [
        { start: '10:00', end: '12:00', type: 'lecture', title: 'Contemporary Issues in Anthropology', code: 'AN50005B', tutor: 'Anthropology Staff', room: 'PSH LKJ' }
      ],
      fri: []
    }
  },

  PSH326: {
    name: 'PSH 326 - Lecture Room',
    building: BUILDINGS.PSH,
    liveStatus: '🟢 FREE NOW (until 18:00)',
    isFreeNow: true,
    desc: '3rd floor lecture room in Professor Stuart Hall Building, bright south-facing views over College Green.',
    schedule: {
      mon: [
        { start: '09:00', end: '11:00', type: 'lecture', title: 'Understanding Creativity', code: 'IS52027A', tutor: 'Henry Morgan', room: 'PSH 326' },
        { start: '13:00', end: '16:00', type: 'lecture', title: 'Applied Machine Learning MSc', code: 'IS71044A', tutor: 'Dr. Prashanth Ravikumar', room: 'PSH 326' }
      ],
      tue: [
        { start: '11:00', end: '13:00', type: 'lecture', title: 'Computing Foundations: Architecture', code: 'IS51003A', tutor: 'Prof. David Howard', room: 'PSH 326' }
      ],
      wed: [],
      thu: [],
      fri: [
        { start: '10:00', end: '13:00', type: 'lecture', title: 'Advanced Graphics & Shaders', code: 'IS53055A', tutor: 'Lance Putnam', room: 'PSH 326' }
      ]
    }
  },

  LIB: {
    name: 'Goldsmiths Library (Silent & Group Pods)',
    building: BUILDINGS.LIB,
    liveStatus: '🟢 OPEN 24/7 (34 Seats Available)',
    isFreeNow: true,
    desc: 'Rutherford Building & Library: 3 floors of silent study, group collaboration pods, laptop loans & print hub.',
    schedule: {
      mon: [], tue: [], wed: [], thu: [], fri: []
    }
  }
};

// ══════════════════════════════════════════════════════════════════
// 3. STREET & FOOTPATH WAYPOINT PATHFINDING
//    Realistic walking paths connecting campus buildings
// ══════════════════════════════════════════════════════════════════
const PATH_WAYPOINTS = {
  // RHB Main Entrance ⇄ CGB (Caroline Graveson Building on Batavia Rd)
  'RHB-CGB': [
    [51.47410, -0.03545], // RHB Main Entrance (Lewisham Way)
    [51.47430, -0.03575], // Lewisham Way sidewalk past Dixon Road
    [51.47480, -0.03660], // Lewisham Way heading northwest
    [51.47515, -0.03730], // New Cross Road / Laurie Grove junction
    [51.47550, -0.03800], // New Cross Road past Deptford Town Hall
    [51.47585, -0.03855], // New Cross Road at Goodwood Road corner
    [51.47615, -0.03868], // Turn into Batavia Road
    [51.47635, -0.03875], // Caroline Graveson Building entrance (Batavia Rd)
  ],

  // RHB ⇄ PSH (Professor Stuart Hall Building on College Green)
  'RHB-PSH': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47385, -0.03585], // Through The Quad
    [51.47345, -0.03640], // College Green central paved path
    [51.47305, -0.03670], // Passing College Green south
    [51.47275, -0.03695], // PSH Main Entrance
  ],

  // CGB ⇄ PSH (Batavia Rd to Stuart Hall Bldg)
  'CGB-PSH': [
    [51.47635, -0.03875], // CGB Batavia Road
    [51.47585, -0.03855], // New Cross Road
    [51.47515, -0.03780], // Laurie Grove south
    [51.47480, -0.03785], // Past Ben Pimlott Building
    [51.47385, -0.03725], // Past Whitehead Building onto College Green
    [51.47275, -0.03695], // PSH Main Entrance
  ],

  // RHB ⇄ Library & Rutherford Building
  'RHB-LIB': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47435, -0.03565], // Dixon Road corner
    [51.47475, -0.03550], // Walkway alongside Rutherford Building
    [51.47505, -0.03530], // Rutherford Building and Library main entrance (book icon)
  ],

  // CGB ⇄ Library & Rutherford Building
  'CGB-LIB': [
    [51.47635, -0.03875], // CGB Batavia Rd
    [51.47585, -0.03855], // New Cross Road
    [51.47545, -0.03780], // New Cross Road past Deptford Town Hall
    [51.47520, -0.03650], // New Cross Road east towards Marquis of Granby
    [51.47505, -0.03530], // Rutherford Building and Library entrance
  ],

  // PSH ⇄ Library
  'PSH-LIB': [
    [51.47275, -0.03695], // PSH Entrance
    [51.47320, -0.03660], // College Green east path
    [51.47385, -0.03585], // Through The Quad
    [51.47435, -0.03565], // Dixon Road
    [51.47505, -0.03530], // Rutherford Building and Library entrance
  ],

  // RHB ⇄ Ben Pimlott (Laurie Grove)
  'RHB-BEN': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47390, -0.03580], // Through The Quad west exit
    [51.47425, -0.03660], // Pedestrian walkway towards Laurie Grove
    [51.47455, -0.03730], // Laurie Grove
    [51.47480, -0.03785], // Ben Pimlott Building entrance (Laurie Grove alcove)
  ],

  // CGB ⇄ Ben Pimlott (Laurie Grove)
  'CGB-BEN': [
    [51.47635, -0.03875], // CGB Batavia Rd
    [51.47585, -0.03855], // New Cross Road
    [51.47520, -0.03780], // Laurie Grove north
    [51.47480, -0.03785], // Ben Pimlott Building entrance
  ],

  // RHB ⇄ Students' Union
  'RHB-SU': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47435, -0.03570], // Dixon Road corner
    [51.47455, -0.03615], // Along Dixon Road past Margaret McMillan
    [51.47470, -0.03650], // Students' Union Building entrance
  ],

  // RHB ⇄ Whitehead Building / Ian Gulland
  'RHB-WHITEHEAD': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47385, -0.03585], // Through The Quad
    [51.47365, -0.03645], // North path of College Green
    [51.47385, -0.03725], // Whitehead Building / Ian Gulland Lecture Theatre
  ],
  'RHB-WH': [
    [51.47410, -0.03545], // RHB Main Entrance
    [51.47385, -0.03585], // Through The Quad
    [51.47365, -0.03645], // North path of College Green
    [51.47385, -0.03725], // Whitehead Building / Ian Gulland Lecture Theatre
  ],
};

// Detailed step instructions for primary routes
const DETAILED_STEP_INSTRUCTIONS = {
  'RHB-CGB': [
    { icon: '🚶', text: 'Exit Richard Hoggart Building (RHB) through the Main Entrance onto Lewisham Way', dist: '30m' },
    { icon: '↰', text: 'Turn right onto Lewisham Way pavement and walk northwest toward New Cross Gate', dist: '240m' },
    { icon: '↑', text: 'Pass the Laurie Grove junction and continue along the wide sidewalk past Deptford Town Hall', dist: '110m' },
    { icon: '↱', text: 'Turn right into Batavia Road (signposted for Goldsmiths Computing)', dist: '80m' },
    { icon: '🏁', text: 'Arrive at Caroline Graveson Building (CGB). Enter through the main doors — CGB 102 MAC Lab is on the Ground Floor', dist: 'Destination' },
  ],
  'CGB-RHB': [
    { icon: '🚶', text: 'Exit Caroline Graveson Building onto Batavia Road', dist: '20m' },
    { icon: '↰', text: 'Walk to the end of Batavia Road and turn left onto Lewisham Way (A20)', dist: '80m' },
    { icon: '↑', text: 'Head southeast along Lewisham Way pavement past Laurie Grove', dist: '250m' },
    { icon: '↱', text: 'Turn into the main entrance forecourt of Richard Hoggart Building (RHB)', dist: '50m' },
    { icon: '🏁', text: 'Enter through the main Victorian doors. Reception is straight ahead, Seminar Room 122 is on the 1st floor', dist: 'Destination' },
  ],
  'RHB-PSH': [
    { icon: '🚶', text: 'From RHB, head toward the rear Quad exit behind the Great Hall', dist: '40m' },
    { icon: '↑', text: 'Follow the paved pedestrian pathway across College Green', dist: '110m' },
    { icon: '↑', text: 'Walk past the Ben Pimlott building on your left toward the glass building ahead', dist: '70m' },
    { icon: '🏁', text: 'Arrive at Professor Stuart Hall Building (PSH). Take the central stairs/lifts to your lecture theatre or Benugo café', dist: 'Destination' },
  ],
  'CGB-PSH': [
    { icon: '🚶', text: 'Exit Caroline Graveson Building onto Batavia Road and turn left onto Lewisham Way', dist: '100m' },
    { icon: '↰', text: 'Walk along Lewisham Way, then turn right into Laurie Grove pedestrian path', dist: '180m' },
    { icon: '↑', text: 'Follow the campus pathway past St James’s Hatcham onto College Green', dist: '130m' },
    { icon: '🏁', text: 'Arrive at Professor Stuart Hall Building (PSH) on the south side of College Green', dist: 'Destination' },
  ],
  'RHB-LIB': [
    { icon: '🚶', text: 'Exit RHB Main Entrance onto Lewisham Way forecourt', dist: '20m' },
    { icon: '↱', text: 'Turn left and walk northeast along Lewisham Way pavement past Dixon Road', dist: '80m' },
    { icon: '🏁', text: 'Enter Rutherford Building and Library through the automatic doors. Benugo Espresso Bar is on your left; Silent zones are on floors 1–3', dist: 'Destination' },
  ],
  'RHB-BEN': [
    { icon: '🚶', text: 'Exit RHB through The Quad west exit behind Great Hall', dist: '35m' },
    { icon: '↑', text: 'Follow the paved pathway to Laurie Grove', dist: '110m' },
    { icon: '🏁', text: 'Enter Ben Pimlott Building via the main entrance on Laurie Grove', dist: 'Destination' },
  ],
  'RHB-SU': [
    { icon: '🚶', text: 'Exit RHB onto Lewisham Way and turn into Dixon Road', dist: '40m' },
    { icon: '↑', text: 'Walk past Margaret McMillan Building along Dixon Road', dist: '70m' },
    { icon: '🏁', text: 'Arrive at Students’ Union Building. SU Café and lounge are on ground and second floors', dist: 'Destination' },
  ],
  'RHB-WHITEHEAD': [
    { icon: '🚶', text: 'Exit Richard Hoggart Building through The Quad west exit', dist: '35m' },
    { icon: '↑', text: 'Follow the northern walkway of College Green toward Laurie Grove', dist: '80m' },
    { icon: '🏁', text: 'Enter Whitehead Building ramp entrance. Ian Gulland Lecture Theatre is straight ahead', dist: 'Destination' },
  ],
  'RHB-WH': [
    { icon: '🚶', text: 'Exit Richard Hoggart Building through The Quad west exit', dist: '35m' },
    { icon: '↑', text: 'Follow the northern walkway of College Green toward Laurie Grove', dist: '80m' },
    { icon: '🏁', text: 'Enter Whitehead Building ramp entrance. Ian Gulland Lecture Theatre is straight ahead', dist: 'Destination' },
  ],
};

// ══════════════════════════════════════════════════════════════════
// 4. APPLICATION STATE
// ══════════════════════════════════════════════════════════════════
const AppState = {
  // Current user location: code or GPS
  currentOriginCode: 'RHB', // Default: inside RHB Main Building
  userLat: BUILDINGS.RHB.lat,
  userLng: BUILDINGS.RHB.lng,
  isLiveGps: false,
  gpsWatchId: null,

  // Active navigation target
  activeTarget: null,

  // Explorer State
  activeMode: 'my', // 'my' | 'programme' | 'module' | 'lecturer' | 'room'
  academicYear: '2026-27',
  selectedTerm: 'autumn',
  currentWeekNumber: 14,
  selectedProgrammeKey: 'bsc_cs_y2',
  selectedModuleKey: 'IS52046B',
  selectedLecturerKey: 'mills',
  selectedRoomKey: 'CGB102',
  searchQuery: '',
  activeDay: 'thu',

  // Maps
  campusMap: null,
  modalMap: null,
  markersLayer: null,
  routeLayer: null,
  modalRouteLayer: null,
  userMarker: null,
  modalUserMarker: null,
  currentFilter: 'all',
};

// Desktop shows the weekly grid matrix; narrower screens show day cards
const DESKTOP_VIEW_QUERY = '(min-width: 900px)';
function isDesktopView() {
  return window.matchMedia(DESKTOP_VIEW_QUERY).matches;
}

// Scientia 30-minute intervals (09:00 to 18:30)
const GRID_TIME_INTERVALS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', 
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', 
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'
];

// ══════════════════════════════════════════════════════════════════
// 5. UTILITIES & HELPERS
// ══════════════════════════════════════════════════════════════════
function $id(id) { return document.getElementById(id); }
function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return document.querySelectorAll(sel); }

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // metres
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const dphi = ((lat2 - lat1) * Math.PI) / 180;
  const dlam = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dphi / 2) ** 2 + Math.cos(phi1) * Math.cos(phi2) * (Math.sin(dlam / 2) ** 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calculatePathDistance(coords) {
  let total = 0;
  for (let i = 1; i < coords.length; i++) {
    total += haversineDistance(coords[i - 1][0], coords[i - 1][1], coords[i][0], coords[i][1]);
  }
  return Math.round(total);
}

function estimateWalkTime(distMetres) {
  return Math.max(1, Math.round(distMetres / 75));
}

function timeToSlotIndex(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  const minutesFromStart = (h - 9) * 60 + m;
  return Math.max(0, Math.floor(minutesFromStart / 30));
}

// Map SVG pins: round head on a stem, with a white category glyph
const PIN_COLOURS = {
  class: '#E8265E',
  study: '#2A7D4F',
  food: '#C97D00',
};

const PIN_GLYPHS = {
  class: 'icon-door',
  study: 'icon-book',
  food: 'icon-coffee',
};

function createBuildingPin(type, label = '', isDestination = false) {
  if (typeof L === 'undefined') return null;
  const size = isDestination ? 38 : 30;
  const colour = isDestination ? '#B3123F' : (PIN_COLOURS[type] || PIN_COLOURS.class);
  const head = size * 0.62;
  const cx = size / 2;
  const glyph = PIN_GLYPHS[type] || PIN_GLYPHS.class;

  return L.divIcon({
    className: 'custom-map-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size - 1],
    popupAnchor: [0, -size],
    html: `
      <div class="pin-wrapper ${isDestination ? 'pin-destination' : ''}">
        <svg class="map-pin-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
          <rect x="${cx - 1.1}" y="${head - 2}" width="2.2" height="${size - head + 2}" rx="1.1" fill="#8F8A85" opacity="0.9"/>
          <circle cx="${cx}" cy="${head}" r="${head - 1}" fill="${colour}"/>
          <circle cx="${cx - head * 0.32}" cy="${head - head * 0.38}" r="${head * 0.2}" fill="#FFFFFF" opacity="0.45"/>
          <circle cx="${cx}" cy="${head}" r="${head - 1}" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.9"/>
          <svg x="${cx - head * 0.52}" y="${head - head * 0.52}" width="${head * 1.04}" height="${head * 1.04}" viewBox="0 0 24 24" style="color:#FFFFFF">
            <use href="#${glyph}"></use>
          </svg>
        </svg>
      </div>`,
  });
}

function createUserLocationPin(label = 'You are here') {
  if (typeof L === 'undefined') return null;
  return L.divIcon({
    className: 'user-location-pin',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `
      <div class="user-pulse-dot" title="${label}">
        <div class="user-pulse-ring"></div>
        <div class="user-core-dot"></div>
      </div>`,
  });
}

// ══════════════════════════════════════════════════════════════════
// 6. DYNAMIC TIMETABLE DATASET RESOLVER
// ══════════════════════════════════════════════════════════════════
// Cohort view for the Year 2 Computer Science programme (same sessions as “my”)
TIMETABLE_DATA['bsc_cs_y2'] = {
  title: 'BSc Computer Science · Year 2',
  subtitle: 'Cohort timetable · Autumn Term 2026/27',
  dept: 'Computing',
  schedule: TIMETABLE_DATA['my'].schedule,
};

// Dropdown values that were spelled differently from their dataset keys
const PROGRAMME_ALIASES = {
  bsc_creative_y2: 'bsc_cc_y2',
  msc_data_sci: 'msc_ds_y1',
};

function getActiveScheduleDataset() {
  // 1. Historical Archive (2025/26)
  if (AppState.academicYear === '2025-26') {
    return {
      title: 'Historical Timetable Archive · 2025/26',
      subtitle: 'Completed Level 4 Year 1 Modules · Computing',
      dept: 'Computing',
      schedule: TIMETABLE_DATA['bsc_cs_y1'].schedule,
      notice: '📁 Viewing last year\'s completed timetable (2025/26). Room allocations shown are historical.'
    };
  }

  // 2. Next Year Provisional (2027/28)
  if (AppState.academicYear === '2027-28') {
    return {
      title: 'Academic Year 2027/28 (Provisional Timetable)',
      subtitle: 'Level 6 Final Year Curriculum Draft · Computing',
      dept: 'Computing',
      schedule: TIMETABLE_DATA['bsc_cs_y3'].schedule,
      notice: '⚠️ Provisional timetable for next year (2027/28). Teaching slots and rooms subject to change w/c 21st September.'
    };
  }

  // 3. Spring Term Preview (Jan – Mar 2027)
  if (AppState.selectedTerm === 'spring') {
    return {
      title: 'Spring Term 2026/27 (Term 2)',
      subtitle: 'Department of Computing · Weeks 20–30 (Jan–Mar 2027)',
      dept: 'Computing',
      schedule: TIMETABLE_DATA['spring'].schedule,
      notice: '🌸 Showing Spring Term timetable preview. Teaching resumes Monday 11th January 2027.'
    };
  }

  // 4. Summer Resits / Clinics
  if (AppState.selectedTerm === 'summer') {
    return {
      title: 'Summer Resits & Project Submissions 2026/27',
      subtitle: 'Assessment Period & Lab Access',
      dept: 'Computing',
      schedule: {
        mon: [{ start: '10:00', end: '13:00', type: 'seminar', title: 'Summer Project Consultation', code: 'IS52099/SUMMER', tutor: 'ACADEMIC ADVISORS', room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB', lat: 51.47405, lng: -0.03550, weeks: 'Resit Period' }],
        tue: [], wed: [],
        thu: [{ start: '14:00', end: '17:00', type: 'lab', title: 'Summer Computing Lab Access & Re-submissions', code: 'CGB-SUMMER-LAB', tutor: 'LAB SUPERVISORS', room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building', bldgCode: 'CGB', lat: 51.47635, lng: -0.03875, weeks: 'Resit Period' }],
        fri: []
      },
      notice: '☀️ Summer assessment clinics and open lab sessions.'
    };
  }

  // 5. Room Schedule View
  if (AppState.activeMode === 'room') {
    const roomKey = AppState.selectedRoomKey || 'CGB102';
    const roomInfo = ROOM_SCHEDULES_DATA[roomKey] || ROOM_SCHEDULES_DATA['CGB102'];

    // Room bookings only carry a room name — add the building and coordinates
    const bldg = roomInfo.building || {};
    const roomSchedule = {};
    Object.keys(roomInfo.schedule || {}).forEach(day => {
      roomSchedule[day] = (roomInfo.schedule[day] || []).map(item => (item.isGap ? item : {
        ...item,
        building: item.building || bldg.name || roomInfo.name,
        bldgCode: item.bldgCode || bldg.code,
        lat: typeof item.lat === 'number' ? item.lat : bldg.lat,
        lng: typeof item.lng === 'number' ? item.lng : bldg.lng,
      }));
    });

    return {
      title: roomInfo.name,
      subtitle: `${roomInfo.liveStatus} · ${roomInfo.desc}`,
      dept: 'Room Schedule',
      schedule: roomSchedule,
      notice: `🚪 Showing all timetable bookings for ${roomInfo.name}. White spaces indicate free drop-in times.`
    };
  }

  // 6. Lecturer View
  if (AppState.activeMode === 'lecturer') {
    const lData = LECTURER_SCHEDULES[AppState.selectedLecturerKey] || LECTURER_SCHEDULES['mills'];
    return {
      title: lData.title,
      subtitle: `${lData.dept} · Week ${AppState.currentWeekNumber}`,
      dept: lData.dept,
      schedule: lData.schedule,
      notice: `👨‍🏫 Showing all scheduled teaching hours for ${lData.name}.`
    };
  }

  // 7. Module Directory View
  if (AppState.activeMode === 'module') {
    const modCode = AppState.selectedModuleKey;
    const filteredSchedule = { mon: [], tue: [], wed: [], thu: [], fri: [] };

    // Search for all occurrences of this module
    ['my', 'bsc_cs_y1', 'bsc_cs_y3', 'bsc_cc_y2', 'msc_ds_y1', 'ba_anthro_y1', 'ba_anthro_y2', 'ba_acting_y1', 'spring'].forEach(k => {
      const sch = TIMETABLE_DATA[k]?.schedule;
      if (!sch) return;
      ['mon', 'tue', 'wed', 'thu', 'fri'].forEach(d => {
        (sch[d] || []).forEach(item => {
          if (!item.isGap && (item.code.includes(modCode || '') || (AppState.searchQuery && item.title.toLowerCase().includes(AppState.searchQuery.toLowerCase())))) {
            if (!filteredSchedule[d].some(x => x.code === item.code && x.start === item.start)) {
              filteredSchedule[d].push(item);
            }
          }
        });
      });
    });

    return {
      title: `Module Timetable: ${modCode}`,
      subtitle: `All Scheduled Lectures, Labs & Seminars · Week ${AppState.currentWeekNumber}`,
      dept: 'Module Directory',
      schedule: filteredSchedule,
      notice: `📚 Showing all teaching activities for ${modCode}. Tap any class to walk there.`
    };
  }

  // 8. Programme of Study View
  if (AppState.activeMode === 'programme') {
    const progKey = AppState.selectedProgrammeKey || 'bsc_cs_y2';
    const pData = TIMETABLE_DATA[progKey]
      || TIMETABLE_DATA[PROGRAMME_ALIASES[progKey]]
      || TIMETABLE_DATA['bsc_cs_y2']
      || TIMETABLE_DATA['my'];
    return {
      title: pData.title,
      subtitle: `${pData.subtitle} · Week ${AppState.currentWeekNumber}`,
      dept: pData.dept,
      schedule: pData.schedule,
      notice: `🎓 Viewing programme timetable for ${pData.title}.`
    };
  }

  // Default: Nazmul Hossain's personal timetable (my)
  return {
    title: TIMETABLE_DATA['my'].title,
    subtitle: `${TIMETABLE_DATA['my'].subtitle} · Week ${AppState.currentWeekNumber}`,
    dept: TIMETABLE_DATA['my'].dept,
    schedule: TIMETABLE_DATA['my'].schedule,
  };
}

// ══════════════════════════════════════════════════════════════════
// 7. SCIENTIA 5-DAY WEEKLY GRID MATRIX RENDERING (DESKTOP)
// ══════════════════════════════════════════════════════════════════
function renderGridTimetable(dataset) {
  const container = $id('weekly-grid-container');
  if (!container) return;

  const totalSlots = GRID_TIME_INTERVALS.length - 1; // 19 half-hour slots
  const days = [
    { key: 'mon', label: 'Monday' },
    { key: 'tue', label: 'Tuesday' },
    { key: 'wed', label: 'Wednesday' },
    { key: 'thu', label: 'Thursday' },
    { key: 'fri', label: 'Friday' },
  ];

  let html = `
    <table class="grid-timetable" role="grid" aria-label="5-Day Timetable Grid">
      <thead>
        <tr class="grid-time-header">
          <th scope="col" class="grid-corner-day-th">Day</th>
          ${GRID_TIME_INTERVALS.slice(0, -1).map(t => `<th scope="col" class="grid-slot-th">${t}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
  `;

  days.forEach(day => {
    html += `<tr class="grid-row"><th scope="row" class="grid-day-th">${day.label}</th>`;
    // Cancelled sessions are announced in the feed, but leave the timetable itself
    const items = getDayItems(dataset, day.key)
      .filter(x => !x.isGap)
      .filter(item => !isCancelledSession(day.key, item));

    if (items.length === 0) {
      html += `<td colspan="${totalSlots}" class="grid-gap-cell" style="padding:14px 20px;position:relative;">
        <span class="empty-day-notice" style="position:sticky;left:140px;color:#8A8A90;font-style:italic;font-size:0.88rem;display:inline-block;white-space:nowrap;font-weight:500;">
          No timetabled activities scheduled
        </span>
      </td></tr>`;
      return;
    }

    // Sort items by start time
    items.sort((a, b) => a.start.localeCompare(b.start));

    let currentSlot = 0;
    items.forEach(item => {
      const itemChange = getItemChange(day.key, item);
      const startTime = itemChange && itemChange.start ? itemChange.start : item.start;
      const endTime = itemChange && itemChange.end ? itemChange.end : item.end;
      const sSlot = timeToSlotIndex(startTime);
      const eSlot = timeToSlotIndex(endTime);

      // Gap before this item
      if (sSlot > currentSlot) {
        const gapSpan = sSlot - currentSlot;
        html += `<td colspan="${gapSpan}" class="grid-gap-cell" title="Free period / Room open"></td>`;
      }

      const itemSpan = Math.max(1, eSlot - sSlot);
      const type = item.type || 'lecture';
      const destination = itemChange
        ? changeDestination(itemChange, item)
        : { room: item.room, building: item.building, code: item.bldgCode, lat: item.lat, lng: item.lng, online: false };
      const cleanRoom = String(destination.room).split(' - ')[0];
      const kindMeta = itemChange ? (CHANGE_KINDS[itemChange.kind] || CHANGE_KINDS.room) : null;
      const changedClass = itemChange ? ` grid-block--changed grid-block--chg-${itemChange.kind}` : '';
      const flag = kindMeta ? `<span class="grid-block__flag">${kindMeta.label}</span>` : '';
      // Every change explains itself on one line, in the same place under the title
      const changeNote = itemChange ? gridChangeNote(itemChange, startTime, endTime) : '';
      const roomHtml = cleanRoom;

      // A cover tutor replaces the name in the block, exactly like the notification
      const newTutor = itemChange && itemChange.now && itemChange.now.tutor
        ? String(itemChange.now.tutor).split(';')[0]
        : '';
      const tutorHtml = newTutor || item.tutor.split(';')[0];

      const cancelledBlock = itemChange && itemChange.kind === 'cancel';
      const onlineBlock = !!destination.online;
      const blockAttrs = (cancelledBlock || onlineBlock)
        ? ''
        : ` data-room="${destination.room}" data-building="${destination.building}" data-code="${destination.code}"`
          + ` data-lat="${destination.lat}" data-lng="${destination.lng}" data-type="class"`;
      const blockTitle = onlineBlock
        ? 'Online — join on Learn.gold'
        : kindMeta
          ? `${kindMeta.label} — ${describeChange(itemChange)}`
          : `Click to view walking route to ${item.room}`;

      html += `
        <td colspan="${itemSpan}" style="padding:3px;">
          <div class="grid-block grid-block--${type}${changedClass}${cancelledBlock || onlineBlock ? '' : ' map-trigger'}"${blockAttrs}
               title="${blockTitle}">
            ${flag}
            <div class="grid-block__top">
              <span class="grid-block__code">${item.code.split('/')[0]}</span>
              <span class="grid-block__type">${type}</span>
            </div>
            <div class="grid-block__title">${item.title}</div>
            ${changeNote}
            <div class="grid-block__bottom">
              <span class="grid-block__tutor" title="${newTutor || item.tutor}">${tutorHtml}</span>
              <span class="grid-block__room">
                <svg class="ui-icon ui-icon--xs" style="color:#111111;"><use href="#icon-location"></use></svg>
                ${roomHtml}
              </span>
            </div>
          </div>
        </td>
      `;
      currentSlot = eSlot;
    });

    // Gap after last item to end of day
    if (currentSlot < totalSlots) {
      const remainingGap = totalSlots - currentSlot;
      html += `<td colspan="${remainingGap}" class="grid-gap-cell" title="Free period"></td>`;
    }

    html += `</tr>`;
  });

  html += `</tbody></table>`;
  container.innerHTML = html;
}

// One compact history line per block, always in the same place under the title
function gridChangeNote(change, start, end) {
  const was = change.was || {};
  const wasSlot = was.start ? `${was.start}${was.end ? `–${was.end}` : ''}` : '';
  const wasRoom = String(was.room || '').split(' - ')[0];
  const wasTutor = String(was.tutor || '').split(';')[0];

  switch (change.kind) {
    case 'time':
      return `<div class="grid-block__note">Now ${start}–${end} · Previously: <s>${wasSlot}</s></div>`;
    case 'room':
    case 'mode':
      return wasRoom ? `<div class="grid-block__note">Previously: <s>${wasRoom}</s></div>` : '';
    case 'tutor':
      return wasTutor ? `<div class="grid-block__note">Previously: <s>${titleCaseName(wasTutor)}</s></div>` : '';
    case 'added':
      return `<div class="grid-block__note">New session · ${start}–${end}</div>`;
    default:
      return '';
  }
}

// ══════════════════════════════════════════════════════════════════
// 8. DAILY CARDS TIMELINE RENDERING (MOBILE FEED)
// ══════════════════════════════════════════════════════════════════
function renderCardTimetable(dataset) {
  const days = ['mon', 'tue', 'wed', 'thu', 'fri'];

  days.forEach(day => {
    const timelineEl = $id(`timeline-${day}`);
    if (!timelineEl) return;

    const items = getDayItems(dataset, day)
      .filter(item => item.isGap || !isCancelledSession(day, item));
    if (items.length === 0) {
      timelineEl.innerHTML = `
        <div class="no-classes">
          <span class="no-classes__emoji">🎉</span>
          <h3>No classes scheduled for this day</h3>
          <p>Free for independent coursework and study.</p>
          <button class="gap-block__btn spaces-trigger" data-gap-start="09:00" data-gap-end="17:00" style="margin-top:14px;">
            🔍 View Free Campus Study Spaces
          </button>
        </div>
      `;
      return;
    }

    timelineEl.innerHTML = items.map(item => {
      if (item.isGap) {
        return `
          <div class="gap-block">
            <div class="gap-block__info">
              <span class="gap-block__icon">☕</span>
              <div>
                <strong>${item.label || 'Study Break'}</strong> (${item.start} – ${item.end})
                <p class="gap-block__sub">Free study rooms available on campus</p>
              </div>
            </div>
            <button class="gap-block__btn spaces-trigger" data-gap-start="${item.start}" data-gap-end="${item.end}">
              🔍 Find Study Spaces
            </button>
          </div>
        `;
      }

      const pillClass = `pill--${item.type || 'lecture'}`;
      const typeLabel = (item.type || 'lecture').charAt(0).toUpperCase() + (item.type || 'lecture').slice(1);

      const itemChange = getItemChange(day, item);
      const kindMeta = itemChange ? (CHANGE_KINDS[itemChange.kind] || CHANGE_KINDS.room) : null;
      const destination = itemChange
        ? changeDestination(itemChange, item)
        : { room: item.room, building: item.building, code: item.bldgCode, lat: item.lat, lng: item.lng, online: false };
      const startTime = itemChange && itemChange.start ? itemChange.start : item.start;
      const endTime = itemChange && itemChange.end ? itemChange.end : item.end;
      const changedClass = itemChange ? ` class-card--changed class-card--chg-${itemChange.kind}` : '';

      const cardDetail = itemChange ? changeDetail(itemChange, destination) : '';
      const cardUrgent = itemChange && itemChange.minutesUntil > -180 && itemChange.minutesUntil <= 120;
      const changeBlock = itemChange
        ? `<div class="class-card__change">
             <span class="change-chip change-chip--${kindMeta.tone}">${kindMeta.label}</span>
             ${cardDetail ? `<p class="class-card__change-text">${cardDetail}</p>` : ''}
             ${cardUrgent ? `<p class="class-card__change-meta">${countdownLabel(itemChange)}</p>` : ''}
           </div>`
        : '';

      const isCancelled = itemChange && itemChange.kind === 'cancel';
      const locationLabel = destination.online
        ? 'Join on Learn.gold'
        : `${shortRoom(destination.room)} · ${destination.building} (Show Walk Route →)`;

      return `
        <article class="class-card class-card--${item.type || 'lecture'}${changedClass}">
          <div class="class-card__time-col">
            <span class="class-card__start">${startTime}</span>
            <div class="class-card__bar"></div>
            <span class="class-card__end">${endTime}</span>
          </div>
          <div class="class-card__body">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="pill ${pillClass}">${typeLabel}</span>
              ${item.weeks ? `<span style="font-size:0.7rem;color:#888;">${item.weeks}</span>` : ''}
            </div>
            <h3 class="class-card__title">${item.title}</h3>
            <p class="class-card__code">${item.code}</p>
            ${itemChange && itemChange.kind === 'tutor' ? '' : `<p class="class-card__tutor">👤 ${item.tutor}</p>`}
            ${changeBlock}
            ${isCancelled
              ? ''
              : destination.online
                ? `<a class="class-card__location-btn" href="https://learn.gold.ac.uk/" target="_blank" rel="noopener">
              <svg class="ui-icon ui-icon--xs"><use href="#icon-external"></use></svg>
              <span>${locationLabel}</span>
            </a>`
                : `<button class="class-card__location-btn map-trigger"
                    data-room="${destination.room}"
                    data-building="${destination.building}"
                    data-code="${destination.code}"
                    data-lat="${destination.lat}"
                    data-lng="${destination.lng}"
                    data-type="class">
              <svg class="ui-icon ui-icon--xs"><use href="#icon-walk"></use></svg>
              <span>${locationLabel}</span>
            </button>`}
          </div>
        </article>
      `;
    }).join('');
  });

  // Ensure active day panel is visible
  qsa('.day-panel').forEach(panel => {
    if (panel && panel.dataset) {
      panel.hidden = panel.dataset.panel !== AppState.activeDay;
    }
  });
}

// Master Render Trigger
function renderTimetable() {
  const dataset = getActiveScheduleDataset();

  // 1. Update Context Banner
  const bannerTag = $id('banner-tag');
  const bannerTitle = $id('banner-title');
  const bannerReset = $id('banner-reset-btn');

  if (bannerTag) {
    bannerTag.textContent = AppState.activeMode === 'my' && AppState.academicYear === '2026-27' && AppState.selectedTerm === 'autumn'
      ? 'MY TIMETABLE'
      : AppState.activeMode === 'lecturer' ? 'LECTURER'
      : AppState.activeMode === 'room' ? 'ROOM AVAILABILITY'
      : AppState.activeMode === 'module' ? 'MODULE LOOKUP'
      : 'PROGRAMME';
  }

  if (bannerTitle) {
    bannerTitle.textContent = `${dataset.title} · ${dataset.subtitle}`;
  }

  if (bannerReset) {
    const isDefault = (AppState.activeMode === 'my' && AppState.academicYear === '2026-27' && AppState.selectedTerm === 'autumn' && AppState.currentWeekNumber === getAcademicWeekNumber());
    bannerReset.hidden = isDefault;
  }

  // 2. Render Grid Timetable
  renderGridTimetable(dataset);

  // 3. Render Daily Cards Timetable
  renderCardTimetable(dataset);

  // 4. Pick the view for the current screen size:
  //    desktop → weekly grid matrix, mobile/tablet → day cards
  const gridWrap = $id('weekly-grid-container');
  const cardsWrap = $id('daily-cards-wrap');
  const desktop = isDesktopView();
  if (gridWrap && cardsWrap) {
    gridWrap.hidden = !desktop;
    cardsWrap.hidden = desktop;
  }

  // 4b. Live change feed: what changed and where to go now
  renderChangeFeed();

  // 5. Update Room Availability Badge if in Room mode
  if (AppState.activeMode === 'room') {
    updateRoomLiveStatus();
  }
}

function updateRoomLiveStatus() {
  const roomKey = AppState.selectedRoomKey || 'CGB102';
  const roomData = ROOM_SCHEDULES_DATA[roomKey];
  const badge = $id('room-live-status');
  if (badge && roomData) {
    badge.textContent = roomData.liveStatus;
    badge.className = `room-status-badge ${roomData.isFreeNow ? '' : 'room-status-badge--busy'}`;
  }
}

// ══════════════════════════════════════════════════════════════════
// 9. INITIALIZE CAMPUS MAP & PINS
// ══════════════════════════════════════════════════════════════════
function buildCampusTileLayer() {
  return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
}

// Frame the whole campus rather than guessing a centre point
function fitCampusView() {
  const map = AppState.campusMap;
  if (!map) return;

  const points = Object.values(BUILDINGS).map(bldg => [bldg.lat, bldg.lng]);
  const bounds = L.latLngBounds(points);
  map.fitBounds(bounds, { padding: [46, 46], maxZoom: 18 });

  // The frame can settle after the first fit, so step out until every pin is on screen
  const size = map.getSize();
  const allPinsVisible = () => {
    const nw = map.latLngToContainerPoint(bounds.getNorthWest());
    const se = map.latLngToContainerPoint(bounds.getSouthEast());
    return nw.y >= 46 && se.y <= size.y - 14 && nw.x >= 10 && se.x <= size.x - 10;
  };

  let guard = 0;
  while (!allPinsVisible() && map.getZoom() > (map.options.minZoom || 0) && guard < 4) {
    map.setZoom(map.getZoom() - 1, { animate: false });
    guard += 1;
  }
}

// North arrow + live 100 m scale bar
function setupMapFurniture() {
  if (!AppState.campusMap) return;

  const update = () => {
    const line = $id('map-scalebar-line');
    const label = $id('map-scalebar-label');
    if (!line || !label) return;

    const map = AppState.campusMap;
    const from = map.containerPointToLatLng([0, 200]);
    const to = map.containerPointToLatLng([100, 200]);
    const metresPer100px = from.distanceTo(to) || 1;
    line.style.width = `${Math.max(30, Math.min(150, Math.round((100 / metresPer100px) * 100)))}px`;
    label.textContent = '100 m';
  };

  AppState.campusMap.on('zoomend', update);
  setTimeout(update, 120);
}

function initCampusMap() {
  const mapContainer = $id('campus-map');
  if (!mapContainer) return;
  if (typeof L === 'undefined') {
    console.warn('Leaflet (L) is not loaded or offline. Skipping map initialization.');
    return;
  }

  AppState.campusMap = L.map('campus-map', {
    center: [51.47440, -0.03660],
    zoom: 17,
    minZoom: 15,
    maxZoom: 20,
    zoomControl: true,
  });

  AppState.tileLayer = buildCampusTileLayer().addTo(AppState.campusMap);

  AppState.markersLayer = L.layerGroup().addTo(AppState.campusMap);
  AppState.routeLayer = L.layerGroup().addTo(AppState.campusMap);

  renderCampusMarkers('all');
  updateUserLocationMarker();
  fitCampusView();
  setupMapFurniture();

  // The map element is sized by the page layout: keep tiles filling it, and re-frame
  // while the frame is still settling (it can mount at a smaller size than it ends up).
  let lastSize = { w: 0, h: 0 };
  let refitTimer = null;

  const syncSize = () => {
    if (!AppState.campusMap) return;
    const size = AppState.campusMap.getSize();
    const changed = size.x !== lastSize.w || size.y !== lastSize.h;
    lastSize = { w: size.x, h: size.y };
    AppState.campusMap.invalidateSize({ pan: false });
    if (changed && !AppState.mapUserMoved) {
      clearTimeout(refitTimer);
      refitTimer = setTimeout(() => {
        if (AppState.campusMap && !AppState.mapUserMoved) fitCampusView();
      }, 200);
    }
  };

  if (typeof ResizeObserver === 'function') {
    AppState.mapResizeObserver = new ResizeObserver(syncSize);
    AppState.mapResizeObserver.observe(mapContainer);
  }

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('resize', syncSize);
  }

  // Once the user takes control of the map, stop re-framing it for them
  const markMapMoved = () => { AppState.mapUserMoved = true; };
  AppState.campusMap.on('dragend', markMapMoved);
  mapContainer.addEventListener('wheel', markMapMoved, { passive: true });
  mapContainer.addEventListener('click', event => {
    if (event.target.closest && event.target.closest('.leaflet-control-zoom')) markMapMoved();
  });

  // Filter buttons
  qsa('.map-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.map-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.currentFilter = btn.dataset.filter;
      renderCampusMarkers(AppState.currentFilter);
    });
  });

  // Quick route shortcut buttons
  qsa('.quick-route-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const from = btn.dataset.from;
      const to = btn.dataset.to;
      setUserOrigin(from);
      const targetBldg = BUILDINGS[to];
      if (targetBldg) {
        startWalkingNavigation(targetBldg.rooms[0] || targetBldg.code, targetBldg.name, to, targetBldg.lat, targetBldg.lng);
      }
    });
  });
}

function renderCampusMarkers(filter = 'all') {
  if (typeof L === 'undefined' || !AppState.markersLayer) return;
  AppState.markersLayer.clearLayers();

  Object.values(BUILDINGS).forEach(bldg => {
    const isCafe = bldg.type === 'food';

    // Cafés sit inside their host building, so they only appear on the Cafés filter
    if (filter === 'all' ? isCafe : bldg.type !== filter) return;

    const isDest = AppState.activeTarget && AppState.activeTarget.code === bldg.code;
    const marker = L.marker([bldg.lat, bldg.lng], {
      icon: createBuildingPin(bldg.type, bldg.code, isDest),
      title: bldg.name,
      zIndexOffset: isDest ? 900 : 200,
    });

    marker.on('click', () => {
      showBuildingPanel(bldg);
    });

    marker.bindTooltip(`
      <div class="map-tooltip__inner">
        <strong>${bldg.name}</strong>
        <span>${bldg.role}</span>
      </div>`, {
      direction: 'top',
      offset: [0, -30],
      className: 'map-tooltip',
    });

    AppState.markersLayer.addLayer(marker);
  });
}

// ══════════════════════════════════════════════════════════════════
// 10. USER LOCATION & LIVE TRACKING
// ══════════════════════════════════════════════════════════════════
function updateUserLocationMarker() {
  if (typeof L === 'undefined' || !AppState.campusMap) return;
  if (!AppState.campusMap) return;

  const lat = AppState.userLat;
  const lng = AppState.userLng;
  const originName = BUILDINGS[AppState.currentOriginCode]?.name || 'Current Location';

  // Update on Main Map
  if (!AppState.userMarker) {
    AppState.userMarker = L.marker([lat, lng], {
      icon: createUserLocationPin(),
      zIndexOffset: 1200,
    }).addTo(AppState.campusMap);

    AppState.userMarker.bindTooltip(`You are here · ${AppState.currentOriginCode}`, {
      permanent: true,
      direction: 'top',
      offset: [0, -14],
      className: 'user-map-tooltip',
    });
  } else {
    AppState.userMarker.setLatLng([lat, lng]);
    AppState.userMarker.setTooltipContent(`You are here · ${AppState.currentOriginCode}`);
  }

  // Update UI indicators
  const badgeText = $id('hero-loc-badge-text');
  if (badgeText) {
    badgeText.textContent = AppState.currentOriginCode === 'GPS'
      ? 'Live GPS location'
      : `In ${AppState.currentOriginCode}`;
  }

  const statusText = $id('tracking-status-text');
  if (statusText) {
    statusText.textContent = AppState.isLiveGps
      ? '📡 Live Device GPS Active'
      : `📍 Simulated in ${AppState.currentOriginCode} (${originName})`;
  }

  const select = $id('user-location-select');
  if (select && select.value !== AppState.currentOriginCode) {
    select.value = AppState.currentOriginCode;
  }

  const modalSelect = $id('modal-origin-select');
  if (modalSelect && modalSelect.value !== AppState.currentOriginCode) {
    modalSelect.value = AppState.currentOriginCode;
  }

  // Recalculate walking path from new position
  if (AppState.activeTarget) {
    drawCampusWalkingRoute(AppState.activeTarget);
  }
}

function setUserOrigin(code) {
  if (code === 'GPS') {
    enableLiveGpsTracking();
    return;
  }

  if (AppState.gpsWatchId !== null) {
    navigator.geolocation.clearWatch(AppState.gpsWatchId);
    AppState.gpsWatchId = null;
  }
  AppState.isLiveGps = false;

  const bldg = BUILDINGS[code];
  if (bldg) {
    AppState.currentOriginCode = code;
    AppState.userLat = bldg.lat;
    AppState.userLng = bldg.lng;
    updateUserLocationMarker();
  }
}

function enableLiveGpsTracking() {
  if (!navigator.geolocation) {
    alert('Geolocation is not supported by your browser.');
    return;
  }

  const statusPill = $id('tracking-status-pill');
  const statusText = $id('tracking-status-text');
  if (statusText) statusText.textContent = '🛰️ Seeking GPS signal…';

  AppState.isLiveGps = true;
  AppState.currentOriginCode = 'GPS';

  AppState.gpsWatchId = navigator.geolocation.watchPosition(
    pos => {
      AppState.userLat = pos.coords.latitude;
      AppState.userLng = pos.coords.longitude;
      const acc = Math.round(pos.coords.accuracy);

      updateUserLocationMarker();
      if (statusText) statusText.textContent = `📡 Live GPS (±${acc}m accuracy)`;
      if (statusPill) statusPill.classList.add('tracking-pill--active');
    },
    err => {
      console.warn('GPS tracking error:', err.message);
      alert('Could not access live device GPS. Reverting to RHB Main Building location.');
      setUserOrigin('RHB');
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 4000 }
  );
}

// ══════════════════════════════════════════════════════════════════
// 11. ROUTE PATHFINDING & DRAWING
// ══════════════════════════════════════════════════════════════════
const CODE_ALIAS = {
  'WH': 'WHITEHEAD',
  'WHITEHEAD': 'WHITEHEAD',
  'C35': 'RHB',
  'REF': 'RHB',
  'CLB': 'LIB',
  'CPS': 'PSH',
  'CSU': 'SU',
  'CCA': 'LAURIE_BATHS',
  'CAFE_35': 'RHB',
  'REFECTORY': 'RHB',
  'CAFE_LIB': 'LIB',
  'CAFE_PSH': 'PSH',
  'CAFE_SU': 'SU',
  'CAFE_CCA': 'LAURIE_BATHS',
};

function getWalkingWaypointsRaw(fromCode, toCode, fromLat, fromLng, toLat, toLng) {
  const normFrom = CODE_ALIAS[fromCode] || fromCode;
  const normTo = CODE_ALIAS[toCode] || toCode;

  const directKey = `${fromCode}-${toCode}`;
  const reverseKey = `${toCode}-${fromCode}`;
  const normDirectKey = `${normFrom}-${normTo}`;
  const normReverseKey = `${normTo}-${normFrom}`;

  if (PATH_WAYPOINTS[directKey]) {
    return [...PATH_WAYPOINTS[directKey]];
  }

  if (PATH_WAYPOINTS[reverseKey]) {
    return [...PATH_WAYPOINTS[reverseKey]].reverse();
  }

  if (PATH_WAYPOINTS[normDirectKey]) {
    const pts = [...PATH_WAYPOINTS[normDirectKey]];
    if (toLat && toLng) pts[pts.length - 1] = [toLat, toLng];
    return pts;
  }

  if (PATH_WAYPOINTS[normReverseKey]) {
    const pts = [...PATH_WAYPOINTS[normReverseKey]].reverse();
    if (toLat && toLng) pts[pts.length - 1] = [toLat, toLng];
    return pts;
  }

  // Fallback interpolation:
  return [
    [fromLat, fromLng],
    [(fromLat * 0.7 + toLat * 0.3), (fromLng * 0.7 + toLng * 0.3)],
    [(fromLat * 0.3 + toLat * 0.7), (fromLng * 0.3 + toLng * 0.7)],
    [toLat, toLng],
  ];
}

// Routes always start and end on the building's real coordinates
function getWalkingWaypoints(fromCode, toCode, fromLat, fromLng, toLat, toLng) {
  const points = getWalkingWaypointsRaw(fromCode, toCode, fromLat, fromLng, toLat, toLng);
  if (points.length) {
    points[0] = [fromLat, fromLng];
    if (toLat && toLng) points[points.length - 1] = [toLat, toLng];
  }
  return points;
}

function getTurnByTurnSteps(fromCode, toCode, originName, destName, room) {
  // Exact wording matching Attachment 3 & 4
  if (toCode === 'CGB' || (room && room.includes('CGB'))) {
    return [
      { icon: '1', text: `Leave ${originName} and head northwest along Lewisham Way toward New Cross Gate` },
      { icon: '2', text: 'Turn left into Batavia Road — Caroline Graveson Building is on your right' },
      { icon: '3', text: `${room || 'Your room'} is inside — follow the signs from the entrance` },
    ];
  }
  if (toCode === 'RHB' || (room && room.includes('RHB'))) {
    return [
      { icon: '1', text: `Leave ${originName} and head southeast along Lewisham Way` },
      { icon: '2', text: 'Richard Hoggart Building is the main entrance on your left' },
      { icon: '3', text: `${room || 'Your room'} is inside — check the floor directory at reception` },
    ];
  }
  const normFrom = CODE_ALIAS[fromCode] || fromCode;
  const normTo = CODE_ALIAS[toCode] || toCode;

  const directKey = `${fromCode}-${toCode}`;
  const normDirectKey = `${normFrom}-${normTo}`;

  if (DETAILED_STEP_INSTRUCTIONS[directKey]) {
    return DETAILED_STEP_INSTRUCTIONS[directKey];
  }

  if (DETAILED_STEP_INSTRUCTIONS[normDirectKey]) {
    return DETAILED_STEP_INSTRUCTIONS[normDirectKey];
  }

  return [
    { icon: '🚶', text: `Start walking from ${originName}`, dist: '0m' },
    { icon: '↑', text: 'Follow campus footpaths toward the main connecting street (Lewisham Way)', dist: '150m' },
    { icon: '↱', text: `Head towards ${destName}`, dist: '180m' },
    { icon: '🏁', text: `Arrive at ${destName} — proceed to ${room || 'your scheduled room'}`, dist: 'Destination' },
  ];
}

function drawRoutePolyline(layerGroup, coords, isAnimated = true) {
  layerGroup.clearLayers();

  // Glow underlay line
  L.polyline(coords, {
    color: '#111111',
    weight: 9,
    opacity: 0.25,
    lineCap: 'round',
    lineJoin: 'round',
  }).addTo(layerGroup);

  // Main high-visibility deep red line
  const mainLine = L.polyline(coords, {
    color: '#111111',
    weight: 5,
    opacity: 0.95,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: isAnimated ? '10, 8' : null,
  }).addTo(layerGroup);

  // Directional arrows
  for (let i = 1; i < coords.length; i++) {
    const p1 = coords[i - 1];
    const p2 = coords[i];
    const midLat = (p1[0] + p2[0]) / 2;
    const midLng = (p1[1] + p2[1]) / 2;
    const angle = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;

    L.marker([midLat, midLng], {
      icon: L.divIcon({
        className: 'route-arrow-icon',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        html: `<div style="transform:rotate(${angle - 90}deg);color:#111111;font-size:16px;line-height:1;font-weight:900;">▲</div>`,
      }),
      interactive: false,
    }).addTo(layerGroup);
  }

  return mainLine;
}

// ══════════════════════════════════════════════════════════════════
// 12. WALKING NAVIGATION TRIGGER & UI UPDATES
// ══════════════════════════════════════════════════════════════════
function startWalkingNavigation(room, buildingName, buildingCode, destLat, destLng) {
  if (/online|teams/i.test(String(room)) || /teams/i.test(String(buildingName))) {
    showToastMessage('This session is online — join on Learn.gold.');
    return;
  }

  closeAllModals();
  const targetCode = buildingCode || (
    room.startsWith('RHB') ? 'RHB' :
    room.startsWith('CGB') ? 'CGB' :
    room.startsWith('PSH') ? 'PSH' :
    'RHB'
  );

  // Always use the surveyed coordinates for the building, not the card's copy
  const targetBuilding = BUILDINGS[targetCode];
  const targetLat = targetBuilding ? targetBuilding.lat : destLat;
  const targetLng = targetBuilding ? targetBuilding.lng : destLng;

  AppState.activeTarget = {
    room,
    buildingName,
    code: targetCode,
    lat: targetLat,
    lng: targetLng,
  };

  drawCampusWalkingRoute(AppState.activeTarget);
  openWalkingNavigationModal(AppState.activeTarget);

  const navCard = $id('active-nav-card');
  if (navCard) navCard.hidden = false;
}

function drawCampusWalkingRoute(target) {
  if (!AppState.campusMap || !AppState.routeLayer) return;

  const fromCode = AppState.currentOriginCode;
  const toCode = target.code;
  const sameBuilding = (CODE_ALIAS[fromCode] || fromCode) === (CODE_ALIAS[toCode] || toCode);
  const waypoints = getWalkingWaypoints(fromCode, toCode, AppState.userLat, AppState.userLng, target.lat, target.lng);
  const dist = calculatePathDistance(waypoints);
  const timeMins = estimateWalkTime(dist);

  if (sameBuilding) {
    AppState.routeLayer.clearLayers();
    AppState.campusMap.setView([target.lat, target.lng], 18);
  } else {
    drawRoutePolyline(AppState.routeLayer, waypoints, true);
    AppState.campusMap.fitBounds(waypoints, { padding: [40, 40] });
  }

  const navCard = $id('active-nav-card');
  const originName = BUILDINGS[fromCode]?.name || 'Current Location';
  if (navCard) {
    navCard.hidden = false;
    $id('nav-origin-label').textContent = `📍 ${originName}`;
    $id('nav-dest-label').textContent = `🏁 ${target.buildingName} · ${target.room}`;
    $id('nav-time').textContent = sameBuilding ? '🚶 You are already here' : `🚶 ~${timeMins} min walk`;
    $id('nav-dist').textContent = sameBuilding ? target.room : `${dist} metres`;

    const summary = sameBuilding
      ? `You are already inside ${target.buildingName}. ${target.room} is in this building — follow the internal signs.`
      : fromCode === 'RHB' && toCode === 'CGB'
      ? 'Exit RHB onto Lewisham Way, walk northwest toward New Cross Gate, and turn into Batavia Road.'
      : fromCode === 'CGB' && toCode === 'RHB'
      ? 'Walk along Batavia Road, head southeast along Lewisham Way past Laurie Grove into RHB Main Entrance.'
      : `Walk along campus footpaths toward ${target.buildingName}.`;

    $id('nav-summary-instruction').textContent = summary;

    const gmapsLink = $id('active-gmaps-link');
    if (gmapsLink) {
      gmapsLink.href = `https://www.google.com/maps/dir/?api=1&origin=${AppState.userLat},${AppState.userLng}&destination=${target.lat},${target.lng}&travelmode=walking`;
    }
  }

  renderCampusMarkers(AppState.currentFilter);
}

// ══════════════════════════════════════════════════════════════════
// 13. NAVIGATION MODAL (Interactive route matching Attachment 3 & 4)
// ══════════════════════════════════════════════════════════════════
const mapModal = $id('map-modal');
const closeModalBtn = $id('close-modal');
const modalCloseBottomBtn = $id('modal-close-bottom');

function closeAllModals() {
  if (mapModal) mapModal.hidden = true;
  const spacesM = $id('spaces-modal');
  if (spacesM) spacesM.hidden = true;
  document.body.style.overflow = '';
}

function openWalkingNavigationModal(target) {
  closeAllModals();

  if (!mapModal) return;

  const fromCode = AppState.currentOriginCode || 'RHB';
  const toCode = target.code || 'RHB';
  const sameBuilding = (CODE_ALIAS[fromCode] || fromCode) === (CODE_ALIAS[toCode] || toCode);
  const originName = BUILDINGS[fromCode]?.name || 'Current Location';
  const waypoints = getWalkingWaypoints(fromCode, toCode, AppState.userLat, AppState.userLng, target.lat, target.lng);
  const dist = calculatePathDistance(waypoints);
  const timeMins = estimateWalkTime(dist);

  // Set modal header matching Attachment 3 & 4: "[Room Code] – [Building Name]"
  const titleEl = $id('modal-room-title');
  if (titleEl) {
    titleEl.textContent = `${target.room} – ${target.buildingName}`;
  }

  // Generate 3 concise numbered steps matching Attachment 3 & 4
  const steps = sameBuilding
    ? [
        { text: `You are already inside ${target.buildingName}.` },
        { text: 'Follow the internal signs and take the stairs or lift to the right floor.' },
        { text: `${target.room} — the room number is marked above the door.` },
      ]
    : getTurnByTurnSteps(fromCode, toCode, originName, target.buildingName, target.room);
  const directionsEl = $id('modal-directions');
  if (directionsEl) {
    directionsEl.innerHTML = steps.map((step, idx) => `
      <div class="modal__step">
        <span class="modal__step-num">${idx + 1}</span>
        <span class="modal__step-text">${step.text}</span>
      </div>
    `).join('');
  }

  // Calculate reference walk times from major campus points
  const pshDist = haversineDistance(BUILDINGS.PSH.lat, BUILDINGS.PSH.lng, target.lat, target.lng);
  const pshMins = estimateWalkTime(pshDist);
  const rhbDist = haversineDistance(BUILDINGS.RHB.lat, BUILDINGS.RHB.lng, target.lat, target.lng);
  const rhbMins = estimateWalkTime(rhbDist);

  // Walk time: the current starting point first, then the other campus landmarks (never repeat it)
  const otherRefs = [
    { code: 'PSH', name: 'Professor Stuart Hall Building', mins: pshMins },
    { code: 'RHB', name: 'Richard Hoggart Building', mins: rhbMins },
  ].filter(ref => ref.code !== (CODE_ALIAS[fromCode] || fromCode));

  const walkTimeEl = $id('modal-walk-time');
  if (walkTimeEl) {
    walkTimeEl.innerHTML = sameBuilding
      ? `
      <svg class="ui-icon ui-icon--sm" style="color:#D4A500;"><use href="#icon-walk"></use></svg>
      <span><strong>You're already inside ${target.buildingName}</strong> — ${target.room} is in this building, no walk needed.</span>
    `
      : `
      <svg class="ui-icon ui-icon--sm" style="color:#D4A500;"><use href="#icon-walk"></use></svg>
      <span><strong>~${timeMins} min walk</strong> from ${originName}${otherRefs.map(ref => ` · ${ref.mins} min from ${ref.name}`).join('')} (${dist}m)</span>
    `;
  }

  // Set Google Maps link
  const gmapsLink = $id('modal-gmaps-link');
  if (gmapsLink) {
    gmapsLink.href = `https://www.google.com/maps/dir/?api=1&origin=${AppState.userLat},${AppState.userLng}&destination=${target.lat},${target.lng}&travelmode=walking`;
  }

  // Sync origin selector
  const originSelect = $id('modal-origin-select');
  if (originSelect) {
    originSelect.value = fromCode;
  }

  mapModal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Render Leaflet map
  setTimeout(() => {
    if (!AppState.modalMap) {
      AppState.modalMap = L.map('modal-map', { zoomControl: true, attributionControl: false });
      buildCampusTileLayer().addTo(AppState.modalMap);
      AppState.modalRouteLayer = L.layerGroup().addTo(AppState.modalMap);
    } else {
      AppState.modalRouteLayer.clearLayers();
    }

    // Dashed walking route between origin and destination
    if (!sameBuilding) {
      L.polyline(waypoints, {
        color: '#111111',
        weight: 4,
        opacity: 0.9,
        dashArray: '6, 8',
        lineJoin: 'round',
      }).addTo(AppState.modalRouteLayer);

      // Blue origin marker
      L.marker([AppState.userLat, AppState.userLng], { icon: createUserLocationPin() })
        .addTo(AppState.modalRouteLayer)
        .bindTooltip(`📍 Start: ${originName}`, { permanent: false, direction: 'top' });
    }

    // Dark red destination marker
    L.marker([target.lat, target.lng], { icon: createBuildingPin('class', target.code, true) })
      .addTo(AppState.modalRouteLayer)
      .bindTooltip(`🏁 ${target.room}`, { permanent: true, direction: 'top', offset: [0, -28], className: 'map-tooltip' });

    if (sameBuilding) {
      AppState.modalMap.setView([target.lat, target.lng], 18);
    } else {
      // Extra headroom so the destination pin and its label are not clipped
      AppState.modalMap.fitBounds(waypoints, { paddingTopLeft: [30, 66], paddingBottomRight: [30, 34] });
    }
    AppState.modalMap.invalidateSize();
  }, 120);
}

function closeNavigationModal() {
  closeAllModals();
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeNavigationModal);
if (modalCloseBottomBtn) modalCloseBottomBtn.addEventListener('click', closeNavigationModal);
if (mapModal) {
  mapModal.addEventListener('click', e => {
    if (e.target === mapModal) closeNavigationModal();
  });
}
// ══════════════════════════════════════════════════════════════════
// 14. BUILDING PANEL (Shown when clicking marker on map)
// ══════════════════════════════════════════════════════════════════
function showBuildingPanel(bldg) {
  const panel = $id('building-panel');
  if (!panel) return;

  $id('bp-name').textContent = bldg.name;
  $id('bp-num').textContent = bldg.num ? `Building ${bldg.num} · Goldsmiths Campus` : 'Goldsmiths Campus';
  $id('bp-room').textContent = bldg.rooms ? bldg.rooms.join(' · ') : bldg.role;
  $id('bp-desc').textContent = `${bldg.desc} (⏰ Open: ${bldg.openHours})`;

  const tagsEl = $id('bp-tags');
  tagsEl.innerHTML = '';
  (bldg.tags || []).forEach(t => {
    const pill = document.createElement('span');
    pill.className = `pill pill--${bldg.type === 'class' ? 'lecture' : bldg.type === 'study' ? 'lab' : 'seminar'}`;
    pill.textContent = t;
    tagsEl.appendChild(pill);
  });

  const navBtn = $id('bp-navigate');
  if (navBtn) {
    navBtn.onclick = () => {
      startWalkingNavigation(bldg.rooms?.[0] || bldg.code, bldg.name, bldg.code, bldg.lat, bldg.lng);
    };
  }

  const dirLink = $id('bp-directions');
  if (dirLink) {
    dirLink.href = `https://www.google.com/maps/dir/?api=1&origin=${AppState.userLat},${AppState.userLng}&destination=${bldg.lat},${bldg.lng}&travelmode=walking`;
  }

  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

const bpClose = $id('bp-close');
if (bpClose) {
  bpClose.addEventListener('click', () => {
    $id('building-panel').hidden = true;
  });
}

// ══════════════════════════════════════════════════════════════════
// 15. EXPLORER, FILTER & REPORT CONTROLS
// ══════════════════════════════════════════════════════════════════
function setupExplorerControls() {
  // Mode tabs
  qsa('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      qsa('.mode-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.dataset.mode;
      AppState.activeMode = mode;

      // Toggle Context Cards
      $id('programme-context-card').hidden = (mode !== 'programme');
      $id('module-context-card').hidden = (mode !== 'module');
      $id('lecturer-context-card').hidden = (mode !== 'lecturer');
      $id('room-context-card').hidden = (mode !== 'room');

      renderTimetable();
    });
  });

  // Programme of Study Selector & Search Filter
  const progCourseSelect = $id('programme-select-dropdown');
  if (progCourseSelect) {
    progCourseSelect.addEventListener('change', e => {
      AppState.selectedProgrammeKey = e.target.value;
      renderTimetable();
    });
  }

  const progFilterInput = $id('prog-filter-input');
  if (progFilterInput && progCourseSelect) {
    progFilterInput.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      Array.from(progCourseSelect.options).forEach(opt => {
        const matches = opt.text.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q);
        opt.hidden = !matches;
      });
    });
  }

  // Module Directory Selector & Quick Chips
  const moduleSelectDropdown = $id('module-select-dropdown');
  if (moduleSelectDropdown) {
    moduleSelectDropdown.addEventListener('change', e => {
      AppState.selectedModuleKey = e.target.value;
      renderTimetable();
    });
  }

  qsa('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const code = chip.dataset.code;
      AppState.selectedModuleKey = code;
      if (moduleSelectDropdown) moduleSelectDropdown.value = code;
      renderTimetable();
    });
  });

  // Lecturer Selector
  const lecturerSelect = $id('lecturer-select');
  if (lecturerSelect) {
    lecturerSelect.addEventListener('change', e => {
      AppState.selectedLecturerKey = e.target.value;
      renderTimetable();
    });
  }

  // Room Schedule Selector & Walk Button
  const roomSelectDropdown = $id('room-select-dropdown');
  if (roomSelectDropdown) {
    roomSelectDropdown.addEventListener('change', e => {
      AppState.selectedRoomKey = e.target.value;
      renderTimetable();
    });
  }

  const roomNavigateBtn = $id('room-navigate-btn');
  if (roomNavigateBtn) {
    roomNavigateBtn.addEventListener('click', () => {
      const roomKey = AppState.selectedRoomKey || 'CGB102';
      const r = ROOM_SCHEDULES_DATA[roomKey];
      if (r) {
        startWalkingNavigation(r.name.split(' - ')[0], r.building.name, r.building.code, r.building.lat, r.building.lng);
      }
    });
  }

  // Academic Year Selector
  const yearSelect = $id('academic-year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', e => {
      AppState.academicYear = e.target.value;
      renderTimetable();
    });
  }

  // Term Selector
  const termSelect = $id('term-select');
  if (termSelect) {
    termSelect.addEventListener('change', e => {
      AppState.selectedTerm = e.target.value;
      renderTimetable();
    });
  }

  // Direct Week Dropdown
  const weekSelectDropdown = $id('week-select-dropdown');
  if (weekSelectDropdown) {
    weekSelectDropdown.addEventListener('change', e => {
      AppState.currentWeekNumber = parseInt(e.target.value, 10);
      updateWeekDisplay();
    });
  }

  // Week Stepper Buttons
  const prevWeekBtn = $id('prev-week-btn');
  const nextWeekBtn = $id('next-week-btn');

  function updateWeekDisplay() {
    renderWeekIndicators();
    renderTimetable();
  }

  if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
      if (AppState.currentWeekNumber > 1) {
        AppState.currentWeekNumber--;
        updateWeekDisplay();
      }
    });
  }

  if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
      if (AppState.currentWeekNumber < 30) {
        AppState.currentWeekNumber++;
        updateWeekDisplay();
      }
    });
  }

  // Quick Horizon Buttons
  const btnNextMonth = $id('btn-next-month');
  if (btnNextMonth) {
    btnNextMonth.addEventListener('click', () => {
      AppState.currentWeekNumber = 18;
      AppState.selectedTerm = 'autumn';
      if (termSelect) termSelect.value = 'autumn';
      updateWeekDisplay();
    });
  }

  const btnNextTerm = $id('btn-next-term');
  if (btnNextTerm) {
    btnNextTerm.addEventListener('click', () => {
      AppState.selectedTerm = 'spring';
      AppState.currentWeekNumber = 20;
      if (termSelect) termSelect.value = 'spring';
      updateWeekDisplay();
    });
  }

  // Legacy Scientia Links
  const linkArchiveYear = $id('link-archive-year');
  if (linkArchiveYear) {
    linkArchiveYear.addEventListener('click', () => {
      AppState.academicYear = '2025-26';
      if (yearSelect) yearSelect.value = '2025-26';
      renderTimetable();
    });
  }

  const linkNextYear = $id('link-next-year');
  if (linkNextYear) {
    linkNextYear.addEventListener('click', () => {
      AppState.academicYear = '2027-28';
      if (yearSelect) yearSelect.value = '2027-28';
      renderTimetable();
    });
  }

  // Jump to Today / Reset
  const btnTodayReset = $id('btn-today-reset');
  const bannerResetBtn = $id('banner-reset-btn');

  function resetToMySchedule() {
    AppState.activeMode = 'my';
    AppState.academicYear = '2026-27';
    AppState.selectedTerm = 'autumn';
    AppState.currentWeekNumber = getAcademicWeekNumber();
    AppState.activeDay = defaultTeachingDay();

    qsa('.mode-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === 'my'));
    $id('programme-context-card').hidden = true;
    $id('module-context-card').hidden = true;
    $id('lecturer-context-card').hidden = true;
    $id('room-context-card').hidden = true;

    if (yearSelect) yearSelect.value = '2026-27';
    if (termSelect) termSelect.value = 'autumn';

    const todayTab = qs(`.day-tab[data-day="${AppState.activeDay}"]`);
    if (todayTab) todayTab.click();

    updateWeekDisplay();
  }

  if (btnTodayReset) btnTodayReset.addEventListener('click', resetToMySchedule);
  if (bannerResetBtn) bannerResetBtn.addEventListener('click', resetToMySchedule);
}

// ══════════════════════════════════════════════════════════════════
// 16. TIMETABLE CARD & LOCATION CLICK HANDLER
// ══════════════════════════════════════════════════════════════════
document.addEventListener('click', e => {
  const trigger = e.target.closest('.map-trigger');
  if (!trigger) return;

  const room = trigger.dataset.room || 'Classroom';
  const building = trigger.dataset.building || 'Campus Building';
  const code = trigger.dataset.code || '';
  const lat = parseFloat(trigger.dataset.lat);
  const lng = parseFloat(trigger.dataset.lng);

  // An online session has no campus address to walk to
  if (/online|teams/i.test(room) || /teams/i.test(building)) {
    showToastMessage('This session is online — join on Learn.gold.');
    return;
  }

  if (!isNaN(lat) && !isNaN(lng)) {
    startWalkingNavigation(room, building, code, lat, lng);
  }
});

// Clear active route button
const clearRouteBtn = $id('clear-route-btn');
if (clearRouteBtn) {
  clearRouteBtn.addEventListener('click', () => {
    AppState.activeTarget = null;
    if (AppState.routeLayer) AppState.routeLayer.clearLayers();
    $id('active-nav-card').hidden = true;
    renderCampusMarkers(AppState.currentFilter);
  });
}

// Open full navigation modal button from in-page card
const openModalBtn = $id('open-full-nav-modal-btn');
if (openModalBtn) {
  openModalBtn.addEventListener('click', () => {
    if (AppState.activeTarget) {
      openWalkingNavigationModal(AppState.activeTarget);
    }
  });
}

// ══════════════════════════════════════════════════════════════════
// 17. LOCATION SELECTORS & GPS CONTROLS
// ══════════════════════════════════════════════════════════════════
const userLocSelect = $id('user-location-select');
if (userLocSelect) {
  userLocSelect.addEventListener('change', e => {
    setUserOrigin(e.target.value);
  });
}

const modalOriginSelect = $id('modal-origin-select');
if (modalOriginSelect) {
  modalOriginSelect.addEventListener('change', e => {
    setUserOrigin(e.target.value);
    if (AppState.activeTarget) {
      openWalkingNavigationModal(AppState.activeTarget);
    }
  });
}

const liveGpsBtn = $id('live-gps-btn');
if (liveGpsBtn) {
  liveGpsBtn.addEventListener('click', () => {
    enableLiveGpsTracking();
  });
}

// ══════════════════════════════════════════════════════════════════
// 18. STUDY SPACES MODAL
// ══════════════════════════════════════════════════════════════════
const spacesModal = $id('spaces-modal');
const closeSpacesModalBtn = $id('close-spaces-modal');

document.addEventListener('click', e => {
  const btn = e.target.closest('.spaces-trigger');
  if (!btn) return;
  const start = btn.dataset.gapStart || '12:00';
  const end = btn.dataset.gapEnd || '15:00';
  openSpacesModal(start, end);
});

function openSpacesModal(start, end) {
  closeAllModals();

  if (!spacesModal) return;

  const gapLabel = $id('spaces-gap-label');
  if (gapLabel) {
    gapLabel.textContent = `Currently unbooked rooms during your timetable gap (${start || '12:00'} – ${end || '15:00'})`;
  }

  const list = $id('spaces-list');
  if (list) {
    list.innerHTML = STUDY_SPACES_DATA.map(space => {
      const dist = haversineDistance(AppState.userLat, AppState.userLng, space.building.lat, space.building.lng);
      const walkMins = estimateWalkTime(dist);

      return `
        <li class="spaces-list__item">
          <div class="spaces-list__main">
            <span class="spaces-list__room">${space.room}</span>
            <span class="spaces-list__building">
              <svg class="ui-icon ui-icon--sm" style="color:#111111;"><use href="#icon-location"></use></svg>
              ${space.building.name}
            </span>
            <div class="spaces-list__features">
              ${space.features.map(f => `<span class="pill pill--lab" style="font-size:0.68rem;padding:2px 7px;">${f}</span>`).join('')}
            </div>
          </div>
          <div class="spaces-list__actions">
            <span class="pill pill--available">Free · ~${space.capacity} seats</span>
            <button class="spaces-list__map-btn map-trigger"
                    data-room="${space.room}"
                    data-building="${space.building.name}"
                    data-code="${space.building.code}"
                    data-lat="${space.building.lat}"
                    data-lng="${space.building.lng}"
                    data-type="study">
              <svg class="ui-icon ui-icon--sm"><use href="#icon-walk"></use></svg>
              <span>Walk Here (~${walkMins}m)</span>
            </button>
          </div>
        </li>
      `;
    }).join('');
  }

  spacesModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSpacesModal() {
  closeAllModals();
}

if (closeSpacesModalBtn) closeSpacesModalBtn.addEventListener('click', closeSpacesModal);
if (spacesModal) {
  spacesModal.addEventListener('click', e => {
    if (e.target === spacesModal) closeSpacesModal();
  });
}

// ══════════════════════════════════════════════════════════════════
// 19. DAY TABS & TIMELINE SWITCHING
// ══════════════════════════════════════════════════════════════════
qsa('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    qsa('.day-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', String(t === tab));
    });
    tab.classList.add('active');

    const day = tab.dataset.day;
    AppState.activeDay = day;

    qsa('.day-panel').forEach(panel => {
      if (panel && panel.dataset) {
        panel.hidden = panel.dataset.panel !== day;
      }
    });
  });
});

// Alert banner dismissal
const alertDismiss = $id('alert-dismiss');
const alertBanner = $id('alert-banner');
if (alertDismiss && alertBanner) {
  alertDismiss.addEventListener('click', () => {
    alertBanner.style.transition = 'opacity 0.25s, max-height 0.35s, padding 0.3s, margin 0.3s';
    alertBanner.style.opacity = '0';
    alertBanner.style.maxHeight = '0';
    alertBanner.style.padding = '0';
    alertBanner.style.margin = '0';
    alertBanner.style.overflow = 'hidden';
  });
}

// ══════════════════════════════════════════════════════════════════
// 20. LIVE TIMETABLE CHANGES
//    A change is announced by the department, and the timetable itself
//    is rewritten: the block moves room/time, or shows struck through.
// ══════════════════════════════════════════════════════════════════
const SESSION_CHANGES = [
  {
    id: 'chg-uc-room',
    kind: 'room',
    day: 'mon',
    sessionCode: 'IS52027A',
    was: { start: '09:00', room: 'PSH 326', building: 'Professor Stuart Hall Building' },
    now: { room: 'RHB 144', building: 'Richard Hoggart Building', bldgCode: 'RHB' },
    announcedMinutesAgo: 6,
    by: 'Department of Computing',
    note: 'Ceiling repair in PSH 326 — same time, same tutor, different building.',
  },
  {
    id: 'chg-oop-time',
    kind: 'time',
    day: 'tue',
    sessionCode: 'IS52059B/AUT/LAB',
    was: { start: '16:00', end: '18:00' },
    now: { start: '14:00', end: '16:00' },
    announcedMinutesAgo: 3,
    by: 'PUTNAM, Lance',
    note: 'Lab pulled forward so the Mac room can be serviced after 16:30.',
  },
  {
    id: 'chg-dp-cancel',
    kind: 'cancel',
    day: 'thu',
    sessionCode: 'IS52061A/AUT/LAB',
    was: { start: '12:00', end: '13:00' },
    now: null,
    announcedMinutesAgo: 18,
    by: 'Department of Computing',
    note: 'Staff illness — materials and the notebook are on Learn.gold.',
  },
  {
    id: 'chg-hci-clinic',
    kind: 'added',
    day: 'thu',
    sessionCode: 'IS52046B/AUT/TUT/01',
    was: null,
    now: {
      start: '14:00', end: '15:00', type: 'seminar',
      title: 'HUMAN-COMPUTER INTERACTION: ASSESSMENT CLINIC',
      tutor: 'MILLS, Gregory',
      room: 'RHB 137', building: 'Richard Hoggart Building', bldgCode: 'RHB',
      lat: 51.47421, lng: -0.03546, weeks: 'Week 14 only',
    },
    announcedMinutesAgo: 32,
    by: 'MILLS, Gregory',
    note: 'Extra drop-in clinic before the coursework deadline.',
  },
  {
    id: 'chg-sdd-tutor',
    kind: 'tutor',
    day: 'fri',
    sessionCode: 'IS52060B/AUT/LEC',
    was: { start: '11:00', tutor: 'McGRATH, Sean' },
    now: { tutor: 'PATEL, Nisha' },
    announcedMinutesAgo: 55,
    by: 'Department of Computing',
    note: 'Sean McGrath is away — Dr Nisha Patel covers this lecture.',
  },
  {
    id: 'chg-sdd-online',
    kind: 'mode',
    day: 'fri',
    sessionCode: 'IS52060B/AUT/LAB',
    was: { start: '09:00', room: 'CGB 102 - MAC Lab - Comp', building: 'Caroline Graveson Building' },
    now: { room: 'Online (Teams)', building: 'Microsoft Teams', bldgCode: 'CGB', online: true },
    announcedMinutesAgo: 90,
    by: 'HUSSAIN, Sadam',
    note: 'Mac lab closed for maintenance — join the Teams meeting instead.',
  },
];

// Local copies: this section renders before the live-calendar helpers are declared
const CHANGE_WEEKDAY_NAMES = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday' };
const CHANGE_DAY_INDEX = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

// One keyword per kind — used identically in the grid, the day cards and the feed
const CHANGE_KINDS = {
  room: { label: 'Moved', icon: 'location', tone: 'room' },
  time: { label: 'Rescheduled', icon: 'clock', tone: 'time' },
  cancel: { label: 'Cancelled', icon: 'close', tone: 'cancel' },
  tutor: { label: 'Tutor', icon: 'user', tone: 'tutor' },
  mode: { label: 'Online', icon: 'external', tone: 'mode' },
  added: { label: 'Extra', icon: 'calendar', tone: 'added' },
};

function changesEnabled() {
  return AppState.activeMode === 'my'
    && AppState.academicYear === '2026-27'
    && AppState.selectedTerm === 'autumn';
}

function nextOccurrence(dayKey, hhmm) {
  const [hour, minute] = String(hhmm).split(':').map(Number);
  const targetIndex = CHANGE_DAY_INDEX[dayKey];
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
  let delta = (targetIndex - now.getDay() + 7) % 7;
  if (delta === 0 && target.getTime() <= now.getTime()) delta = 7;
  target.setDate(target.getDate() + delta);
  return target;
}

function resolveChange(change) {
  const schedule = TIMETABLE_DATA.my.schedule[change.day] || [];
  const base = change.was
    ? schedule.find(item => !item.isGap
        && item.code.startsWith(change.sessionCode.split('/')[0])
        && (!change.was.start || item.start === change.was.start))
    : null;

  const start = (change.now && change.now.start) || (change.was && change.was.start) || (base && base.start);
  const end = (change.now && change.now.end) || (change.was && change.was.end) || (base && base.end);
  const startDate = nextOccurrence(change.day, start);

  return {
    ...change,
    base,
    start,
    end,
    startDate,
    minutesUntil: Math.round((startDate - Date.now()) / 60000),
  };
}

let changeCache = { at: 0, list: [] };

function getChanges() {
  if (Date.now() - changeCache.at < 5000 && changeCache.list.length) return changeCache.list;
  const list = SESSION_CHANGES.map(resolveChange).sort((a, b) => a.minutesUntil - b.minutesUntil);
  changeCache = { at: Date.now(), list };
  return list;
}

// Every item shown in the timetable, including sessions added after publication
function getDayItems(dataset, dayKey) {
  const items = (dataset.schedule[dayKey] || []).slice();
  const isMySchedule = dataset === TIMETABLE_DATA.my || dataset.schedule === TIMETABLE_DATA.my.schedule;
  if (isMySchedule && changesEnabled()) {
    getChanges()
      .filter(change => change.kind === 'added' && change.day === dayKey && change.now)
      .forEach(change => {
        items.push({
          ...change.now,
          code: change.sessionCode,
          isGap: false,
          isAdded: true,
          change,
        });
      });
  }
  // Chronological order, so an added session lands in the right place in the day
  return items.sort((a, b) => String(a.start).localeCompare(String(b.start)));
}

function getItemChange(dayKey, item) {
  if (!changesEnabled()) return null;
  if (item.change) return item.change;
  return getChanges().find(change => change.day === dayKey && change.base === item) || null;
}

// A cancelled session is announced in the feed, but it leaves the timetable itself
function isCancelledSession(dayKey, item) {
  const change = getItemChange(dayKey, item);
  return !!change && change.kind === 'cancel';
}

function countdownLabel(change) {
  const minutes = change.minutesUntil;
  if (minutes <= 0 && minutes > -180) return 'in progress';
  if (minutes <= 0) return `${CHANGE_WEEKDAY_NAMES[change.day]} ${change.start}`;
  if (minutes < 60) return `starts in ${minutes} min`;
  if (minutes < 240) return `starts in ${Math.round(minutes / 60)} h`;
  return `${CHANGE_WEEKDAY_NAMES[change.day]} ${change.start}`;
}

function describeChange(change) {
  const was = change.was || {};
  const now = change.now || {};
  const wasSlot = was.start ? `${was.start}${was.end ? `–${was.end}` : ''}` : '';
  switch (change.kind) {
    case 'room':
      return `Go to ${now.room} (${now.building}) — was ${was.room}`;
    case 'time':
      return `Now ${now.start}–${now.end} — was ${wasSlot}`;
    case 'cancel':
      return `No class — was ${wasSlot}${change.base && change.base.room ? ` in ${change.base.room}` : ''}`;
    case 'tutor':
      return `Taught by ${titleCaseName(now.tutor)} — was ${titleCase(was.tutor)}`;
    case 'mode':
      return `Join online — was ${was.room}`;
    case 'added':
      return `New session ${now.start}–${now.end} in ${now.room}`;
    default:
      return 'Timetable updated';
  }
}

// Room codes read the same in the grid, the feed and every action button
function shortRoom(room) {
  return String(room || '').split(' - ')[0];
}

// The room a student should actually walk to
function changeDestination(change, item) {
  const now = change && change.now ? change.now : {};
  const room = now.room || (item && item.room) || '';
  const building = now.building || (item && item.building) || '';
  const code = now.bldgCode || (item && item.bldgCode) || '';
  let lat = now.lat;
  let lng = now.lng;

  if ((lat == null || lng == null) && item) {
    lat = item.lat;
    lng = item.lng;
  }
  if ((lat == null || lng == null) && BUILDINGS[code]) {
    lat = BUILDINGS[code].lat;
    lng = BUILDINGS[code].lng;
  }
  return { room, building, code, lat, lng, online: !!now.online };
}

const CHANGE_SUMMARY_LABELS = {
  cancel: ['cancelled', 'cancelled'],
  room: ['moved', 'moved'],
  time: ['rescheduled', 'rescheduled'],
  mode: ['online', 'online'],
  tutor: ['tutor', 'tutor'],
  added: ['extra', 'extra'],
};

// One wording for “what it was”, shared by the feed, the day cards and the hero
function previousSlotText(change) {
  const was = change.was || {};
  const base = change.base || {};
  const start = was.start || base.start || '';
  const end = was.end || base.end || '';
  return start ? `${start}${end ? `–${end}` : ''}` : '';
}

// A room is always written the same way — code · building — current or previous
function previousRoomText(change) {
  const was = change.was || {};
  const base = change.base || {};
  const room = shortRoom(was.room || base.room);
  const code = was.bldgCode || base.bldgCode || room.split(' ')[0];
  const building = was.building || base.building || (BUILDINGS[code] && BUILDINGS[code].name) || '';
  return building && building !== room ? `${room} · ${building}` : room;
}

// Every change line uses one template — what is true now, then what it was —
// so all six statuses read the same way, with the same emphasis.
function previousLine(change) {
  const was = change.was || {};
  const base = change.base || {};

  switch (change.kind) {
    case 'room':
    case 'mode':
      return `Previously: <s>${previousRoomText(change)}</s>`;
    case 'time':
      return `Previously: <s>${previousSlotText(change)}</s>`;
    case 'tutor':
      return `Previously: <s>${titleCaseName(was.tutor)}</s>`;
    default:
      return '';
  }
}

function changeDetail(change, destination) {
  const old = previousLine(change);
  const nowRoom = shortRoom((destination && destination.room) || (change.now && change.now.room));

  switch (change.kind) {
    case 'room':
      return `Now <strong>${nowRoom} · ${destination.building}</strong> · ${old}`;
    case 'time':
      return `Now <strong>${change.start}–${change.end}</strong> · ${old}`;
    case 'mode':
      return `Now <strong>on Teams</strong> · ${old}`;
    case 'tutor':
      return `Now taught by <strong>${titleCaseName(change.now && change.now.tutor)}</strong> · ${old}`;
    case 'added':
      return `New session · <strong>${nowRoom} · ${destination.building}</strong>`;
    case 'cancel':
      return 'No class — you do not need to travel';
    default:
      return '';
  }
}

function changeRowHtml(change) {
  const kind = CHANGE_KINDS[change.kind] || CHANGE_KINDS.room;
  const title = titleCase((change.now && change.now.title) || (change.base && change.base.title) || 'Session');
  const when = `${CHANGE_WEEKDAY_NAMES[change.day]} ${change.start}${change.end ? `–${change.end}` : ''}`;
  const destination = changeDestination(change, change.base);
  const detail = changeDetail(change, destination);

  const canWalk = change.kind !== 'cancel' && !destination.online && destination.lat != null;
  const shortRoom = String(destination.room || '').split(' - ')[0];
  const walkBtn = canWalk
    ? `<button type="button" class="change-row__btn change-row__btn--go map-trigger"
         data-room="${destination.room}" data-building="${destination.building}"
         data-code="${destination.code}" data-lat="${destination.lat}" data-lng="${destination.lng}"
         data-type="class">
         <svg class="ui-icon ui-icon--xs"><use href="#icon-walk"></use></svg>
         <span>Guide me to ${shortRoom}</span>
       </button>`
    : '';

  const urgent = change.minutesUntil > -180 && change.minutesUntil <= 120;
  const countdown = urgent ? `<span class="change-row__countdown">${countdownLabel(change)}</span>` : '';
  const calLabel = change.kind === 'cancel' ? 'Remove from calendar' : 'Add updated session';

  return `
    <article class="change-row change-row--${kind.tone}">
      <div class="change-row__main">
        <div class="change-row__top">
          <span class="change-row__chip">
            <svg class="ui-icon ui-icon--xs"><use href="#icon-${kind.icon}"></use></svg>
            ${kind.label}
          </span>
          <span class="change-row__when">${when}</span>
          ${countdown}
        </div>
        <p class="change-row__title">${title}</p>
        <p class="change-row__detail">${detail}</p>
      </div>
      <div class="change-row__actions">
        ${walkBtn}
        <button type="button" class="change-row__btn change-row__btn--cal" data-change-ics="${change.id}">
          <svg class="ui-icon ui-icon--xs"><use href="#icon-calendar"></use></svg>
          <span>${calLabel}</span>
        </button>
      </div>
    </article>
  `;
}

function changeSummaryHtml(changes) {
  const counts = {};
  changes.forEach(change => { counts[change.kind] = (counts[change.kind] || 0) + 1; });
  return Object.keys(CHANGE_SUMMARY_LABELS)
    .filter(kind => counts[kind])
    .map(kind => {
      const [one, many] = CHANGE_SUMMARY_LABELS[kind];
      const tone = (CHANGE_KINDS[kind] || CHANGE_KINDS.room).tone;
      return `<span class="change-sum change-sum--${tone}"><strong>${counts[kind]}</strong> ${counts[kind] === 1 ? one : many}</span>`;
    })
    .join('');
}

function renderChangeFeed() {
  const feed = $id('change-feed');
  if (!feed) return;
  const note = $id('timetable-note');

  if (!changesEnabled()) {
    feed.hidden = true;
    if (note) note.hidden = true;
    return;
  }

  const changes = getChanges();
  const list = $id('change-feed-list');
  const meta = $id('change-feed-meta');
  const summary = $id('change-feed-summary');

  if (list) list.innerHTML = changes.map(changeRowHtml).join('');
  if (summary) summary.innerHTML = changeSummaryHtml(changes);
  if (meta) {
    const stamp = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    meta.textContent = `${changes.length} session${changes.length === 1 ? '' : 's'} updated · checked ${stamp}`;
  }
  feed.hidden = !changes.length;
  if (note) note.hidden = false;

  renderAlertBanner(changes);
}

function renderAlertBanner(changes) {
  const banner = $id('alert-banner');
  const title = $id('alert-banner-title');
  const detail = $id('alert-banner-detail');
  const action = $id('alert-banner-action');
  if (!banner || !title || !detail) return;

  if (!changes || !changes.length) {
    banner.hidden = true;
    return;
  }

  const imminent = changes.find(change => change.minutesUntil > -5 && change.minutesUntil <= 45);
  const primary = imminent || changes[0];
  const kind = CHANGE_KINDS[primary.kind] || CHANGE_KINDS.room;
  const destination = changeDestination(primary, primary.base);
  const nowRoom = (primary.now && primary.now.room) || destination.room;
  const wasRoom = (primary.was && primary.was.room) || '';

  if (imminent) {
    title.textContent = `Starts in ${Math.max(0, imminent.minutesUntil)} min · ${kind.label}:`;
  } else {
    title.textContent = `${kind.label}:`;
  }

  if (primary.kind === 'cancel') {
    detail.textContent = `${titleCase((primary.base && primary.base.title) || 'Session')} on ${CHANGE_WEEKDAY_NAMES[primary.day]} at ${primary.start} is cancelled — you do not need to travel.`;
  } else if (primary.kind === 'mode') {
    detail.textContent = `${titleCase((primary.base && primary.base.title) || 'Session')} is now online — was ${wasRoom}. Check Learn.gold for the Teams link.`;
  } else if (primary.kind === 'time') {
    detail.textContent = `${titleCase((primary.base && primary.base.title) || 'Session')} now runs ${primary.start}–${primary.end} instead of ${primary.was.start}–${primary.was.end}${wasRoom ? ` in ${wasRoom}` : ''}.`;
  } else if (primary.kind === 'tutor') {
    detail.textContent = `${titleCase((primary.base && primary.base.title) || 'Session')} is now taught by ${titleCase(primary.now.tutor)} instead of ${titleCase(primary.was.tutor)}.`;
  } else if (primary.kind === 'added') {
    detail.textContent = `New session added: ${titleCase(primary.now.title.toLowerCase())}, ${primary.start}–${primary.end} in ${primary.now.room}.`;
  } else {
    detail.textContent = `${titleCase((primary.base && primary.base.title) || 'Session')} has moved to ${nowRoom} (${destination.building}) — was ${wasRoom}.`;
  }

  if (action) {
    const canWalk = primary.kind !== 'cancel' && !destination.online && destination.lat != null;
    action.hidden = !canWalk;
    if (canWalk) {
      action.dataset.room = destination.room;
      action.dataset.building = destination.building;
      action.dataset.code = destination.code;
      action.dataset.lat = destination.lat;
      action.dataset.lng = destination.lng;
      action.dataset.type = 'class';
      const label = action.querySelector('span');
      if (label) label.textContent = `Guide me to ${destination.room}`;
    }
  }
}

// ══════════════════════════════════════════════════════════════════
// 20b. CALENDAR SYNC (.ICS) — Google, Microsoft & Apple
//    Events keep a stable UID and bump SEQUENCE on change, so importing
//    an update replaces the old entry instead of duplicating it.
// ══════════════════════════════════════════════════════════════════
function pad2(value) {
  return String(value).padStart(2, '0');
}

function icsStamp(date) {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}`
    + `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`;
}

function icsLocal(date) {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}`
    + `T${pad2(date.getHours())}${pad2(date.getMinutes())}00`;
}

function icsText(value) {
  return String(value == null ? '' : value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

const ICS_TIMEZONE = [
  'BEGIN:VTIMEZONE',
  'TZID:Europe/London',
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:+0000',
  'TZOFFSETTO:+0100',
  'TZNAME:BST',
  'DTSTART:19700329T010000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0100',
  'TZOFFSETTO:+0000',
  'TZNAME:GMT',
  'DTSTART:19701025T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
];

function buildSessionEvents() {
  const { start: weekStart } = getWeekRange(AppState.currentWeekNumber);
  const dayOffsets = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4 };
  const events = [];
  // Export what is on screen — term, archive year or programme view
  const dataset = getActiveScheduleDataset();

  Object.keys(dayOffsets).forEach(dayKey => {
    getDayItems(dataset, dayKey)
      .filter(item => !item.isGap)
      .forEach(item => {
        const change = getItemChange(dayKey, item);
        const startTime = change && change.start ? change.start : item.start;
        const endTime = change && change.end ? change.end : item.end;
        const date = new Date(weekStart);
        date.setDate(date.getDate() + dayOffsets[dayKey]);

        const [startHour, startMinute] = startTime.split(':').map(Number);
        const [endHour, endMinute] = endTime.split(':').map(Number);
        const dtStart = new Date(date);
        dtStart.setHours(startHour, startMinute, 0, 0);
        const dtEnd = new Date(date);
        dtEnd.setHours(endHour, endMinute, 0, 0);

        const destination = change ? changeDestination(change, item) : null;

        events.push({
          item,
          change,
          dayKey,
          dtStart,
          dtEnd,
          room: destination ? destination.room : item.room,
          building: destination ? destination.building : item.building,
          online: !!(destination && destination.online),
          cancelled: !!(change && change.kind === 'cancel'),
        });
      });
  });

  return events;
}

function buildVevent(event, stamp) {
  const { item, change, dayKey, dtStart, dtEnd, room, building, online, cancelled } = event;
  const codeShort = (item.code || 'session').split('/')[0];
  const uid = `${codeShort}-${dayKey}-${String(item.start).replace(':', '')}@timetable.gold.ac.uk`;

  const description = [
    item.code,
    `Tutor: ${item.tutor}`,
    item.weeks ? `Weeks: ${item.weeks}` : '',
    change ? `UPDATED: ${describeChange(change)}` : '',
    change ? `${change.note || ''}` : '',
    cancelled ? 'This session has been cancelled by the department.' : '',
    online ? 'Join online — link on Learn.gold.' : '',
    'Goldsmiths timetable · live changes in the timetable app.',
  ].filter(Boolean).join('\n');

  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/London:${icsLocal(dtStart)}`,
    `DTEND;TZID=Europe/London:${icsLocal(dtEnd)}`,
    `LAST-MODIFIED:${stamp}`,
    `SEQUENCE:${change ? 3 : 0}`,
    `SUMMARY:${icsText(`${titleCase(item.title)}${cancelled ? ' — CANCELLED' : ''}`)}`,
    `LOCATION:${icsText(cancelled ? 'Cancelled' : (online ? 'Online (Teams)' : `${room}, ${building}, Goldsmiths, New Cross, London SE14 6NW`))}`,
    `DESCRIPTION:${icsText(description)}`,
    cancelled ? 'STATUS:CANCELLED' : 'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'END:VEVENT',
  ];
}

function buildIcsCalendar(events) {
  const stamp = icsStamp(new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Goldsmiths Timetable//Campus Navigation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${icsText(`Goldsmiths Timetable · Week ${AppState.currentWeekNumber}`)}`,
    'X-WR-TIMEZONE:Europe/London',
    'REFRESH-INTERVAL;VALUE=DURATION:PT15M',
    'X-PUBLISHED-TTL:PT15M',
    ...ICS_TIMEZONE,
  ];

  events.forEach(event => lines.push(...buildVevent(event, stamp)));
  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}

function downloadIcs(filename, content) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function downloadTimetableIcs(provider) {
  const events = buildSessionEvents();
  downloadIcs(`goldsmiths-timetable-week-${AppState.currentWeekNumber}.ics`, buildIcsCalendar(events));

  const messages = {
    apple: 'Downloaded — tap the file on iPhone or Mac to add it to Apple Calendar.',
    google: 'Downloaded — in Google Calendar: Settings → Import & export → select the file.',
    outlook: 'Downloaded — in Outlook: Add calendar → Upload from file.',
  };
  showToastMessage(messages[provider] || 'Timetable .ics downloaded.');
}

function downloadChangedSessionIcs(changeId) {
  const event = buildSessionEvents().find(entry => entry.change && entry.change.id === changeId);
  if (!event) return;
  const codeShort = (event.item.code || 'session').split('/')[0];

  if (event.cancelled) {
    downloadIcs(`${codeShort.toLowerCase()}-cancelled.ics`, buildIcsCalendar([event]));
    showToastMessage('Cancellation downloaded — importing it removes that session from your calendar.');
    return;
  }

  downloadIcs(`${codeShort.toLowerCase()}-updated.ics`, buildIcsCalendar([event]));
  showToastMessage('Updated session downloaded — importing it replaces the old calendar entry.');
}

function showToastMessage(message) {
  const toast = $id('sync-toast');
  if (!toast) return;
  const label = toast.querySelector('span');
  if (label) label.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToastMessage.timer);
  showToastMessage.timer = setTimeout(() => toast.classList.remove('show'), 4200);
}

qsa('[data-sync]').forEach(button => {
  button.addEventListener('click', () => downloadTimetableIcs(button.dataset.sync));
});

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-change-ics]');
  if (!trigger) return;
  downloadChangedSessionIcs(trigger.dataset.changeIcs);
});

renderChangeFeed();
setInterval(renderChangeFeed, 60000);
setInterval(renderNextSessionCard, 60000);

// The grid/cards switch at 900px — re-render when the window crosses it
let layoutResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(layoutResizeTimer);
  layoutResizeTimer = setTimeout(() => {
    renderTimetable();
    renderNextSessionCard();
  }, 160);
});
window.downloadTimetableIcs = downloadTimetableIcs;
window.downloadChangedSessionIcs = downloadChangedSessionIcs;

// Escape key closes modals
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    [mapModal, spacesModal].forEach(m => {
      if (m && !m.hidden) {
        m.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }
});

// ══════════════════════════════════════════════════════════════════
// 21. MOBILE NAVIGATION DRAWER & GLOBAL SEARCH
// ══════════════════════════════════════════════════════════════════
function setupMobileNavigation() {
  const toggle = $id('mobile-menu-toggle');
  const drawer = $id('mobile-menu-drawer');
  const overlay = $id('mobile-drawer-overlay');
  const closeBtn = $id('mobile-drawer-close');
  if (!toggle || !drawer || !overlay) return;

  const openDrawer = () => {
    overlay.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    overlay.hidden = true;
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    if (drawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Following an in-page link closes the drawer so the target is visible
  qsa('.mobile-drawer__link').forEach(link => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  window.addEventListener('resize', () => {
    if (isDesktopView() && drawer.classList.contains('open')) closeDrawer();
  });
}

function setupGlobalSearch() {
  const trigger = $id('global-search-btn');
  const bar = $id('gold-search-bar');
  const input = $id('global-search-input');
  const closeBtn = $id('gold-search-close');
  if (!trigger || !bar || !input) return;

  const openSearch = () => {
    bar.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    input.focus();
    input.select();
  };

  const closeSearch = () => {
    bar.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  };

  trigger.addEventListener('click', () => {
    if (bar.hidden) openSearch();
    else closeSearch();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runGlobalSearch(input.value);
    }
    if (e.key === 'Escape') closeSearch();
  });
}

// Search modules, rooms and lecturers, then open that explorer view
function runGlobalSearch(rawQuery) {
  const query = (rawQuery || '').trim().toLowerCase();
  if (query.length < 2) return;

  // Score every option so an exact code or name beats a mention inside a longer label
  const targets = [
    { selectId: 'lecturer-select', mode: 'lecturer', stateKey: 'selectedLecturerKey' },
    { selectId: 'room-select-dropdown', mode: 'room', stateKey: 'selectedRoomKey' },
    { selectId: 'module-select-dropdown', mode: 'module', stateKey: 'selectedModuleKey' },
  ];
  const compact = query.replace(/[^a-z0-9]/g, '');

  let best = null;
  targets.forEach(target => {
    const select = $id(target.selectId);
    if (!select) return;

    Array.from(select.options).forEach(option => {
      const value = option.value.toLowerCase();
      // Staff entries list their modules after “·” — don’t match those
      const label = target.mode === 'lecturer' ? option.text.split('·')[0] : option.text;
      const text = label.toLowerCase();
      let score = 0;
      if (value === query) score = 100;
      else if (value.startsWith(query)) score = 85;
      else if (text.startsWith(query)) score = 75;
      else if (text.includes(query)) score = 60;
      else if (target.mode === 'module' && compact.length >= 2
        && searchInitials(option.text).toLowerCase().includes(compact)) score = 40;

      if (score && (!best || score > best.score)) best = { ...target, value: option.value, score };
    });
  });

  if (!best) {
    showToastMessage(`No match for “${rawQuery.trim()}” — try a code like IS52046B or HCI.`);
    return;
  }

  const tab = Array.from(qsa('.mode-tab')).find(t => t.dataset.mode === best.mode);
  if (tab) tab.click();

  const select = $id(best.selectId);
  if (select) select.value = best.value;
  AppState[best.stateKey] = best.value;
  renderTimetable();

  const bar = $id('gold-search-bar');
  if (bar) bar.hidden = true;

  const weekSection = $id('week');
  if (weekSection) weekSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// “Human-Computer Interaction” → HCI, so acronyms work in the search bar
function searchInitials(text) {
  return String(text)
    .split('|').pop()
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(word => word && !/^\d+$/.test(word))
    .map(word => word[0])
    .join('');
}

// ══════════════════════════════════════════════════════════════════
// 21a. LIVE CALENDAR: today's date, week numbering, next session
// ══════════════════════════════════════════════════════════════════
// Week 14 of 2026/27 runs Monday 09 Nov – Sunday 15 Nov 2026
const WEEK_ANCHOR = { week: 14, start: new Date(2026, 10, 9) };
const WEEKDAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WEEKDAY_NAMES = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday' };

function getWeekRange(weekNumber) {
  const start = new Date(WEEK_ANCHOR.start);
  start.setDate(start.getDate() + (weekNumber - WEEK_ANCHOR.week) * 7);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return { start, end };
}

function formatWeekRange(weekNumber) {
  const { start, end } = getWeekRange(weekNumber);
  const startMonth = start.toLocaleDateString('en-GB', { month: 'short' });
  const endMonth = end.toLocaleDateString('en-GB', { month: 'short' });
  const startDay = String(start.getDate()).padStart(2, '0');
  const endDay = String(end.getDate()).padStart(2, '0');
  const year = end.getFullYear();
  return startMonth === endMonth
    ? `${startDay}–${endDay} ${startMonth} ${year}`
    : `${startDay} ${startMonth} – ${endDay} ${endMonth} ${year}`;
}

function weekNumberForDate(date) {
  const start = new Date(WEEK_ANCHOR.start.getFullYear(), WEEK_ANCHOR.start.getMonth(), WEEK_ANCHOR.start.getDate());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return WEEK_ANCHOR.week + Math.floor(Math.round((day - start) / 86400000) / 7);
}

function getAcademicWeekNumber() {
  return weekNumberForDate(new Date());
}

// Today when it is a teaching day, otherwise the next Monday
function defaultTeachingDay() {
  const key = WEEKDAY_KEYS[new Date().getDay()];
  return WEEKDAY_NAMES[key] ? key : 'mon';
}

function updateLiveHeader() {
  const now = new Date();

  const dateEl = $id('live-date');
  if (dateEl) {
    const weekday = now.toLocaleDateString('en-GB', { weekday: 'long' });
    const rest = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    dateEl.textContent = `${weekday}, ${rest}`;
  }

  const greeting = $id('greeting-text');
  if (greeting) {
    const hour = now.getHours();
    const part = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    greeting.textContent = `${part}, Nazmul 👋 ·`;
  }
}

function renderWeekIndicators() {
  const display = $id('current-week-display');
  if (display) {
    display.innerHTML = `<strong>Week ${AppState.currentWeekNumber}</strong> · ${formatWeekRange(AppState.currentWeekNumber)}`;
  }

  const badge = $id('hero-week-badge');
  if (badge) {
    const termLabel = AppState.academicYear === '2025-26' ? '2025/26 Archive'
      : AppState.academicYear === '2027-28' ? '2027/28 Provisional'
      : AppState.selectedTerm === 'spring' ? 'Spring Term'
      : AppState.selectedTerm === 'summer' ? 'Summer Period'
      : 'Autumn Term';
    badge.textContent = `${termLabel} · Week ${AppState.currentWeekNumber}`;
  }

  const select = $id('week-select-dropdown');
  if (select && select.value !== String(AppState.currentWeekNumber)) {
    select.value = String(AppState.currentWeekNumber);
  }
}

// Rebuild the week dropdown so every week shows its real date range
function buildWeekOptions() {
  const select = $id('week-select-dropdown');
  if (!select) return;
  const currentWeek = getAcademicWeekNumber();
  const options = [];

  for (let week = 1; week <= 30; week++) {
    const isCurrent = week === currentWeek;
    const label = `Week ${String(week).padStart(2, '0')} (${formatWeekRange(week)})${isCurrent ? ' · Current' : ''}`;
    options.push(`<option value="${week}"${isCurrent ? ' selected' : ''}>${label}</option>`);
  }

  select.innerHTML = options.join('');
  select.value = String(AppState.currentWeekNumber);
}

// Find the next teaching session for the hero card, starting from today.
// Cancelled sessions are skipped, and moved/online ones use the new time and room.
function getNextSession() {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  for (let offset = 0; offset < 8; offset++) {
    const day = new Date(now);
    day.setDate(day.getDate() + offset);
    const key = WEEKDAY_KEYS[day.getDay()];
    if (!WEEKDAY_NAMES[key]) continue;

    const entries = getDayItems(TIMETABLE_DATA.my, key)
      .filter(item => !item.isGap)
      .map(item => {
        const change = getItemChange(key, item);
        return {
          item,
          change,
          start: change && change.start ? change.start : item.start,
          end: change && change.end ? change.end : item.end,
        };
      })
      .filter(entry => !entry.change || entry.change.kind !== 'cancel')
      .sort((a, b) => a.start.localeCompare(b.start));

    if (!entries.length) continue;

    const entry = offset === 0
      ? entries.find(candidate => {
          const [h, m] = candidate.end.split(':').map(Number);
          return h * 60 + m > nowMinutes;
        })
      : entries[0];

    if (entry) return { ...entry, dayKey: key, offset };
  }

  return null;
}

function titleCaseName(text) {
  return titleCase(text).replace(/^Mc([a-z])/, (match, letter) => `Mc${letter.toUpperCase()}`);
}

function titleCase(text) {
  const smallWords = new Set(['and', 'or', 'of', 'the', 'to', 'for', 'in', 'on', 'at', 'a', 'an']);
  return String(text)
    .toLowerCase()
    .split(/\s+/)
    .map((word, index) => {
      if (index > 0 && smallWords.has(word)) return word;
      return word.replace(/(^|-)([a-z])/g, (match, prefix, letter) => prefix + letter.toUpperCase());
    })
    .join(' ')
    .replace(/\bAi\b/g, 'AI')
    .replace(/\bHci\b/g, 'HCI');
}

function renderNextSessionCard() {
  const next = getNextSession();
  if (!next) return;
  const { item: session, change, dayKey, offset, start, end } = next;
  const destination = change
    ? changeDestination(change, session)
    : { room: session.room, building: session.building, code: session.bldgCode, lat: session.lat, lng: session.lng, online: false };

  const pill = $id('next-class-pill');
  if (pill) {
    const type = session.type || 'lecture';
    pill.className = `activity-pill activity-pill--${type}`;
    pill.textContent = type.charAt(0).toUpperCase() + type.slice(1);
  }

  const kind = change ? (CHANGE_KINDS[change.kind] || CHANGE_KINDS.room) : null;

  const dayLabel = $id('next-class-day-label');
  if (dayLabel) {
    dayLabel.textContent = offset === 0
      ? 'Next Scheduled Teaching Session · Today'
      : `Next Scheduled Teaching Session · ${WEEKDAY_NAMES[dayKey]}`;
  }

  // The status sits in its own badge, using the same palette as the timetable
  const status = $id('next-class-status');
  if (status) {
    status.hidden = !change;
    status.className = change ? `status-badge status-badge--${kind.tone}` : 'status-badge';
    status.innerHTML = change
      ? `<svg class="ui-icon ui-icon--xs"><use href="#icon-${kind.icon}"></use></svg>${kind.label}`
      : '';
  }

  const previous = $id('next-class-previous');
  if (previous) {
    const previousHtml = change ? previousLine(change) : '';
    previous.hidden = !previousHtml;
    previous.innerHTML = previousHtml;
  }

  const code = $id('next-class-code');
  if (code) code.textContent = `${session.code.split('/')[0]} · Computer Science Y2`;

  const title = $id('next-class-title');
  if (title) title.textContent = titleCase(session.title);

  const time = $id('next-class-time');
  if (time) time.textContent = `${start} – ${end}`;

  const tutors = $id('next-class-tutors');
  if (tutors) {
    const tutor = change && change.now && change.now.tutor ? change.now.tutor : session.tutor;
    tutors.textContent = titleCaseName(tutor);
  }

  const place = $id('next-class-place');
  if (place) {
    place.innerHTML = destination.online
      ? '<strong>Online</strong> · Microsoft Teams'
      : `<strong>${shortRoom(destination.room)}</strong> · ${destination.building}`;
  }

  const button = $id('next-class-location');
  if (button) {
    const arrow = $id('next-class-arrow');
    const iconUse = button.querySelector('svg.ui-icon use');

    if (destination.online) {
      button.classList.remove('map-trigger');
      delete button.dataset.room;
      delete button.dataset.building;
      delete button.dataset.code;
      delete button.dataset.lat;
      delete button.dataset.lng;
      button.onclick = () => window.open('https://learn.gold.ac.uk/', '_blank', 'noopener');
      if (arrow) arrow.hidden = true;
      if (iconUse) iconUse.setAttribute('href', '#icon-external');
    } else {
      button.classList.add('map-trigger');
      button.onclick = null;
      if (arrow) arrow.hidden = false;
      if (iconUse) iconUse.setAttribute('href', '#icon-walk');
      button.dataset.room = destination.room;
      button.dataset.building = destination.building;
      button.dataset.code = destination.code;
      button.dataset.lat = destination.lat;
      button.dataset.lng = destination.lng;
      button.dataset.type = 'class';
    }
  }
}

// Highlight the section link that matches what is on screen
function setupSectionNav() {
  const links = Array.from(qsa('.gold-charcoal-link'));
  if (!links.length) return;

  const entries = links
    .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter(entry => entry.section);
  if (!entries.length) return;

  const setActive = (entry) => {
    links.forEach(link => link.classList.remove('active'));
    entry.link.classList.add('active');
  };

  const onScroll = () => {
    let current = entries[0];
    entries.forEach(entry => {
      if (entry.section.getBoundingClientRect().top <= 150) current = entry;
    });
    setActive(current);
  };

  links.forEach(link => link.addEventListener('click', () => {
    const entry = entries.find(item => item.link === link);
    if (entry) setActive(entry);
  }));

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ══════════════════════════════════════════════════════════════════
// 21b. INLINE SHORTCUTS (footer links & mobile tab bar)
// ══════════════════════════════════════════════════════════════════
function setExplorerMode(mode) {
  const tab = Array.from(qsa('.mode-tab')).find(t => t.dataset.mode === mode);
  if (tab) tab.click();
}
window.setExplorerMode = setExplorerMode;

function setHorizonYear(year) {
  AppState.academicYear = year;
  const select = $id('academic-year-select');
  if (select) select.value = year;
  renderTimetable();
}
window.setHorizonYear = setHorizonYear;

function setHorizonTerm(term) {
  AppState.selectedTerm = term;
  const select = $id('term-select');
  if (select) select.value = term;
  renderTimetable();
}
window.setHorizonTerm = setHorizonTerm;

function triggerCafeFilter() {
  const foodBtn = qs('.map-filter[data-filter="food"]');
  if (foodBtn) foodBtn.click();
  const mapSection = $id('map-section');
  if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
window.triggerCafeFilter = triggerCafeFilter;

// Keep the timetable view in sync when the window crosses the breakpoint
let viewportIsDesktop = null;
function syncViewMode() {
  const desktop = isDesktopView();
  if (desktop === viewportIsDesktop) return;
  viewportIsDesktop = desktop;
  renderTimetable();
}

// ══════════════════════════════════════════════════════════════════
// 22. BOOTSTRAP ON LOAD
// ══════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  try { initCampusMap(); } catch (e) { console.warn('Map init:', e); }
  try { setupExplorerControls(); } catch (e) { console.warn('Controls init:', e); }
  try { setupMobileNavigation(); } catch (e) { console.warn('Mobile nav init:', e); }
  try { setupGlobalSearch(); } catch (e) { console.warn('Search init:', e); }

  // Follow today's date: open the current teaching week and day
  const academicWeek = getAcademicWeekNumber();
  if (academicWeek >= 1 && academicWeek <= 30) {
    AppState.currentWeekNumber = academicWeek;
  }
  AppState.activeDay = defaultTeachingDay();

  try { updateLiveHeader(); } catch (e) { console.warn('Date init:', e); }
  try { buildWeekOptions(); } catch (e) { console.warn('Week options init:', e); }
  try { renderWeekIndicators(); } catch (e) { console.warn('Week display init:', e); }
  try { renderNextSessionCard(); } catch (e) { console.warn('Next session init:', e); }
  try { setupSectionNav(); } catch (e) { console.warn('Section nav init:', e); }

  viewportIsDesktop = isDesktopView();
  try { renderTimetable(); } catch (e) { console.warn('Timetable init:', e); }

  if (typeof window.matchMedia === 'function') {
    const media = window.matchMedia(DESKTOP_VIEW_QUERY);
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', syncViewMode);
    } else if (typeof media.addListener === 'function') {
      media.addListener(syncViewMode);
    }
  }

  // Open the day matching today (or Monday at the weekend)
  const todayTab = qs(`.day-tab[data-day="${AppState.activeDay}"]`);
  if (todayTab) todayTab.click();
});



