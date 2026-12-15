// All of the portfolio's content lives in this one file.
// Edit it to update the site; no component needs to change.

export type Entry = {
  when: string;
  title: string;
  org: string;
  points: string[];
  tags?: string[];
};

/**
 * A video for a project card. It only appears if `src` and `poster` both point
 * to real files in /public. Always say which hardware version is on screen in
 * `version` (for example "Arduino Uno build"), and describe only what the
 * footage actually shows in `caption`.
 */
export type ProjectVideo = {
  src: string; // e.g. "/videos/robot-balancing.mp4" (H.264 MP4 plays on phones)
  poster: string; // e.g. "/videos/robot-balancing.jpg"
  caption: string;
  version?: string;
  type?: string; // defaults to video/mp4
  /** Set both for a portrait clip so the player keeps its shape. */
  width?: number;
  height?: number;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Photographs get an even square frame; diagrams and screenshots keep the white one. */
  photo?: boolean;
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  /** Gives the project its own page at /projects/<slug>; the card then stays short. */
  slug?: string;
  meta: string;
  metric: string;
  metricLabel: string;
  summary: string;
  points: string[];
  /** Optional labelled lists, shown instead of `points` (e.g. my part vs the team's). */
  groups?: { label: string; points: string[] }[];
  tags: string[];
  color: string;
  featured?: boolean;
  videos?: ProjectVideo[];
  images?: ProjectImage[];
  links?: ProjectLink[];
};

export const profile = {
  name: "Abdulrauf Abdulrauf",
  initials: "AA",
  role: "Mechatronics Engineer",
  location: "Ilorin, Nigeria",
  status: "Open to graduate and junior engineering roles",
  pitch: {
    before: "I build ",
    em1: "embedded systems",
    middle: ", robots and IoT devices, and add ",
    em2: "applied machine learning",
    after: " where it helps.",
  },
  sidebarBlurb:
    "Embedded systems, controls, robotics and IoT, with applied AI/ML. First Class B.Eng., FUT Minna.",
  email: "abdulrahuf77750@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/abdulrauf-abdulrauf-67877a247",
    github: "https://github.com/Abdulrahuf7775",
    // Put the PDF at public/cv.pdf and set this to "/cv.pdf".
    cv: "/cv.pdf" as string | null,
  },
  // Put a photo at public/hero.jpg and set this to "/hero.jpg".
  // Until then the illustrated landscape is shown.
  heroImage: null as string | null,
  avatar: "/avatar.webp" as string | null,
};

export const glance = {
  big: {
    value: "4.70",
    unit: "/5.00",
    label:
      "First Class B.Eng. in Mechatronics Engineering, Federal University of Technology, Minna. On the VC Academic Merit List every year from 100 to 500 Level.",
  },
  stats: <{ value: string; unit?: string; label: string }[]>[
    { value: "5+", label: "Students I led on the self-balancing robot team" },
    { value: "2", label: "Internships at NNPC and NITDA/NCAIR" },
    { value: "10", label: "Engineering projects built or designed" },
    { value: "1", label: "Conference paper on robotics" },
  ],
};

export const about = {
  lead: "I build machines that sense, decide and act, from the circuit board up to the AI model.",
  // **bold** marks highlighted phrases.
  paragraphs: [
    "I'm a **Mechatronics Engineering graduate** from the Federal University of Technology, Minna, where I finished with a **First Class (CGPA 4.70/5.00)**. My work sits where hardware meets intelligence: I wire up the sensors, write the firmware, tune the controllers, and then train the models that turn raw readings into decisions.",
    "Two projects show the range. I led the team behind a **self-balancing delivery robot**, where I worked on sensor calibration, embedded C++ firmware and PID tuning, and which became a conference paper presented at the LSU African in Research Program 2.0. For my final-year project I built the **sensor and LoRa radio hardware** of a soil-monitoring system, while my teammate worked on the prediction and advisory layers.",
    "I've also worked in industry, first in the **Automation Department at NNPC**, where I kept equipment records and engineering documentation for automation systems, then as a technical intern at **NITDA's National Centre for Artificial Intelligence and Robotics**, where I did Python data work and built dataset-preparation and model-training pipelines.",
    "I'm now looking for graduate and junior roles in **embedded systems, controls, robotics and IoT**, with applied AI/ML as a supporting strength. I'm based in Ilorin and looking at Lagos-area, remote and international opportunities. Outside work, you'll find me tinkering with DIY electronics, analysing football stats, or working through maths challenges.",
  ],
};

export const experience: Entry[] = [
  {
    when: "Jul 2025 — Nov 2025",
    title: "Technical Intern",
    org: "NITDA · National Centre for AI and Robotics (NCAIR), Abuja",
    points: [
      "Chosen for a technical internship at NCAIR, Nigeria's national AI and robotics research centre",
      "Sports analytics: ran the full data science workflow on football datasets, from data ingestion and cleaning to exploratory analysis, feature engineering, modelling and interactive charts",
      "Weather forecasting: sourced the datasets from reliable meteorological sources and built the preprocessing and model-training pipeline",
      "Built up my Python, machine learning and data science skills on real team projects",
    ],
    tags: ["Python", "Pandas", "NumPy", "Plotly", "Seaborn", "Machine learning"],
  },
  {
    when: "Jun 2025 — Jul 2025",
    title: "Engineering Intern, Automation Department",
    org: "NNPC, Abuja",
    points: [
      "Worked in the Automation Department of Nigeria's national energy company",
      "Kept the department's technical records up to date, including maintenance logs, equipment records, procurement documents and engineering reports for automation systems",
      "Saw industrial-scale automation up close, along with the safety rules and engineering workflows that keep it running",
    ],
    tags: ["Industrial automation", "Technical documentation", "Safety protocols"],
  },
  {
    when: "2021 — 2026",
    title: "Peer Tutor and Group Leader",
    org: "Federal University of Technology, Minna",
    points: [
      "Peer tutor in Control Systems and Mathematics: classmates came to me for help with hard problems, and I supported the whole class over several semesters",
      "Led the 5+ member self-balancing robot team and the 7-member sun-tracking solar panel team from first idea to final delivery",
      "Member of the National Association of Mechatronic Engineering and Technology Students (NAMTES) throughout university",
    ],
    tags: ["Leadership", "Teaching", "Teamwork"],
  },
];

export const projects: Project[] = [
  {
    name: "Self-Balancing Delivery Robot",
    slug: "self-balancing-robot",
    meta: "2024 — 2026 · Team leader · Arduino Uno build",
    metric: "PID",
    metricLabel: "balance control, conference paper",
    summary:
      "A robot that keeps itself upright on two wheels, built as a small delivery platform and written up as a conference paper.",
    points: [
      "Led a team of 5+ students from first concept to a paper presented at the LSU African in Research Program 2.0 on 14 February 2026",
      "Built the Arduino Uno version around an MPU6050 motion sensor and an L298N motor driver",
      "Calibrated the MPU6050 so the controller gets a reliable tilt reading",
      "Wrote and optimised the embedded C++ firmware, including the feedback loop",
      "Tuned the PID balance controller, with MATLAB supporting the tuning work",
    ],
    tags: ["Arduino Uno", "MPU6050", "Embedded C++", "PID tuning", "MATLAB", "Team leadership"],
    color: "#818cf8",
    featured: true,
    images: [
      {
        src: "/projects/robot/structure.jpg",
        alt: "Two-wheeled robot with stacked wooden decks on threaded rods, carrying a laptop",
        caption: "The structure: stacked wooden decks on threaded rods, on two wheels.",
        width: 464,
        height: 464,
        photo: true,
      },
      {
        src: "/projects/robot/side.jpg",
        alt: "Side view of the robot standing upright with a laptop on top",
        caption: "Side view, upright with a laptop as the load.",
        width: 464,
        height: 464,
        photo: true,
      },
    ],
    videos: [
      {
        src: "/videos/robot-balancing.mp4",
        poster: "/videos/robot-balancing.jpg",
        version: "Arduino Uno build",
        caption: "Staying upright on two wheels and moving across a tiled floor with a laptop on top. No sound.",
        width: 464,
        height: 832,
      },
    ],
  },
  {
    name: "Soil Doctor: Multi-Sensor Soil Monitoring over LoRa",
    slug: "soil-doctor",
    meta: "2026 · Two-person final-year project · Sensor hardware and LoRa system by me",
    metric: "LoRa",
    metricLabel: "long-range sensor-to-gateway link",
    summary:
      "Solar-powered field nodes read soil conditions and send them by long-range radio to a gateway that raises alerts, so readings can leave a field that has no Wi-Fi. A teammate built the web app and machine-learning side on top of that data.",
    points: [],
    groups: [
      {
        label: "My part: sensor nodes",
        points: [
          "ESP32 nodes reading a 7-in-1 RS485 probe (including NPK, pH, EC, moisture and temperature), a capacitive moisture sensor, a DHT11 and a NEO-6M GPS",
          "Power from a solar panel, TP4056 charge controller, 18650 cells and a boost converter",
          "C++ firmware that reads the probe over Modbus with a CRC check and sends a GPS-tagged packet over a 433 MHz SX1278 LoRa module every three minutes",
        ],
      },
      {
        label: "My part: gateway",
        points: [
          "ESP32 gateway firmware that receives the node packets and raises threshold-based alerts on the device itself",
          "Serves its own web page, can fall back to its own Wi-Fi access point, and forwards readings to Supabase, Firebase and Google Sheets when online",
        ],
      },
      {
        label: "Field test on a working farm",
        points: [
          "Deployed three nodes in July 2026; two reported during the recorded session and one was offline",
          "The link held at 50 to 300 m with line of sight. Sloping ground interrupted it until the node was repositioned",
          "In very dry soil the NPK readings fell to near zero, a limit of the probe worth knowing before trusting nutrient values",
        ],
      },
      {
        label: "Teammate's part: Israel Durotoye",
        points: [
          "Built the SOILNET web app, LSTM models for crop recommendation, forecasting and anomaly screening, and a retrieval-augmented assistant that turns readings into advice",
          "Alongside the hardware feed, the app also uses simulated sensor nodes",
        ],
      },
    ],
    tags: ["ESP32", "LoRa SX1278", "RS485 Modbus", "GPS", "Embedded C++", "Solar power", "IoT"],
    color: "#5eead4",
    featured: true,
    images: [
      {
        src: "/projects/soil/node-field.jpg",
        photo: true,
        alt: "Sensor node enclosure with solar panel on the ground among young crops",
        caption: "A node deployed on the farm.",
        width: 670,
        height: 713,
      },
      {
        src: "/projects/soil/node-mound.jpg",
        photo: true,
        alt: "Sensor node on a raised soil mound with its probe inserted in the soil",
        caption: "A node on a dry raised mound, probe in the soil.",
        width: 726,
        height: 825,
      },
      {
        src: "/projects/soil/node-parts.jpg",
        photo: true,
        alt: "Five-pin soil probe and small solar panel laid on the white enclosure lid",
        caption: "The 7-in-1 RS485 soil probe and solar panel.",
        width: 788,
        height: 854,
      },
      {
        src: "/projects/soil/node-enclosure.jpg",
        photo: true,
        alt: "Closed white sensor node enclosure with a solar panel on top",
        caption: "Assembled node enclosure.",
        width: 669,
        height: 435,
      },
      {
        src: "/projects/soil/app-dashboard.jpg",
        alt: "SOILNET dashboard showing soil readings and a field report for a simulated node",
        caption: "Teammate's web app (Israel Durotoye): dashboard, shown with a simulated node.",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/soil/app-assistant.jpg",
        alt: "Soil Doctor assistant report with a recommended action for a rice field",
        caption: "Teammate's assistant (Israel Durotoye): advice report for a simulated node.",
        width: 1440,
        height: 1049,
      },
    ],
    links: [
      { label: "My hardware and firmware repo", href: "https://github.com/Abdulrahuf7775/FinalYearProject" },
      { label: "Israel's software repo", href: "https://github.com/Israel-Durotoye/final-year-project" },
    ],
  },
  {
    name: "L298N Motor-Driver Board (KiCad)",
    slug: "motor-driver-board",
    meta: "Schematic and PCB layout · KiCad",
    metric: "L298N",
    metricLabel: "dual H-bridge driver design",
    summary:
      "A schematic and two-layer PCB layout for a dual H-bridge motor driver with its own 5 V regulator, designed in KiCad.",
    points: [
      "Schematic: an L298N dual H-bridge for two DC motors, 1N5822 Schottky diodes on the motor outputs, an LM7805 5 V regulator with input and output capacitors, a power LED and a 7-pin control header",
      "Layout: a two-layer through-hole board with screw terminals for the motors and the supply, routed in KiCad",
      "Shown as a design project. No fabrication or bench-test results are published for this board.",
    ],
    tags: ["KiCad", "PCB design", "Schematic capture", "L298N", "Motor drivers"],
    color: "#38bdf8",
    featured: true,
    images: [
      {
        src: "/projects/motor-driver-layout.png",
        alt: "3D render of the motor-driver PCB layout showing the L298N, eight diodes, screw terminals and capacitors on a dark green board",
        caption: "3D render of the board layout, exported from my KiCad project.",
        width: 1179,
        height: 1352,
      },
      {
        src: "/projects/motor-driver-schematic.png",
        alt: "Schematic of the motor driver: L298N with eight 1N5822 diodes, an LM7805 regulator, screw terminals and a power LED",
        caption: "Schematic, exported from the same KiCad project.",
        width: 1700,
        height: 1650,
      },
    ],
  },
  {
    name: "Sun-Tracking Solar Panel",
    meta: "2024 · Team leader, team of 7",
    metric: "180°",
    metricLabel: "of daily sun tracking",
    summary: "A solar panel that turns to follow the sun all day to collect more energy.",
    points: [
      "Two light sensors (LDRs) detect where the sunlight is strongest",
      "Servo motors turn the panel to face it, across a full 180° from morning to evening",
      "It charged more consistently than a fixed panel",
      "I coordinated how the parts fit together, ran the testing schedule and led final delivery",
    ],
    tags: ["LDR sensors", "Servo control", "Solar"],
    color: "#fbbf24",
  },
  {
    name: "Wall-Climbing Robot",
    meta: "2026 · Assistant team lead",
    metric: "ESP32",
    metricLabel: "suction climber",
    summary: "A robot that sticks to vertical walls with suction and drives up them.",
    points: [
      "Built with the fabrication team using an ESP32 controller, an acrylic body, a suction system, motors and wheels",
      "Coated the wheels for extra grip on the wall",
    ],
    tags: ["ESP32", "Robotics", "Fabrication"],
    color: "#38bdf8",
  },
  {
    name: "Sports Analytics Dashboard",
    meta: "2025 · NITDA / NCAIR",
    metric: "Data",
    metricLabel: "to insight",
    summary: "A football dashboard that turns raw match data into player and team insights.",
    points: [
      "Took the full pipeline from raw dataset to interactive charts",
      "Showed player performance, team comparisons and trends over time",
    ],
    tags: ["Pandas", "Plotly", "Seaborn", "EDA"],
    color: "#f472b6",
  },
  {
    name: "Weather Forecast System",
    meta: "2025 · NITDA / NCAIR",
    metric: "ML",
    metricLabel: "forecasting",
    summary: "A machine-learning app that forecasts the weather.",
    points: [
      "Collected the data from authoritative meteorological sources",
      "Built the preprocessing and model-training pipeline",
    ],
    tags: ["Python", "Machine learning", "Data pipelines"],
    color: "#a3e635",
  },
  {
    name: "SmartTutor, an AI Tutoring Website",
    meta: "2024 · Core logic developer",
    metric: "AI",
    metricLabel: "tutor",
    summary: "An AI-powered website that helps students learn.",
    points: [
      "Designed the intelligence layer that powers the tutoring",
      "Built the pipelines for gathering and preparing the data, and helped connect it to the front end",
    ],
    tags: ["Python", "AI", "HTML/CSS"],
    color: "#c084fc",
  },
  {
    name: "Custom Object Detection with YOLO",
    meta: "2024 · Personal research",
    metric: "YOLO",
    metricLabel: "transfer learning",
    summary: "Training ready-made YOLO models to spot new kinds of objects.",
    points: [
      "Used transfer learning in PyTorch to train detectors on my own labelled datasets",
      "Compared how the models performed under different training settings",
    ],
    tags: ["PyTorch", "YOLOv5/v8", "OpenCV"],
    color: "#fb923c",
  },
  {
    name: "Smart Home Automation Prototype",
    meta: "2023 · FUT Minna",
    metric: "Home",
    metricLabel: "automation",
    summary: "A microcontroller system for switching home appliances on and off.",
    points: [
      "Controlled appliances over serial communication",
      "Wrote the interface logic in Python and C, then tested and debugged every input and output device",
    ],
    tags: ["Microcontrollers", "Python", "C"],
    color: "#2dd4bf",
  },
];

export const research = {
  when: "Presented 14 February 2026 · LSU African in Research Program 2.0",
  title: "Development of a Self-Balancing Autonomous Robot Using PID Control Algorithm",
  authorsBefore: "T.A. Folorunso, J.A. Bala, C.O. Ameh, ",
  me: "A.O. Abdulrauf",
  authorsAfter: ", B.O. Olawoore and H.A. Ikhaghu",
  summary:
    "The paper documents the robot's hardware design, its control architecture, how we tuned the PID controller, and the experiments that validated it. I co-authored it with a fellow student and our faculty supervisors, and it grew out of the project I led.",
  tags: ["PID control", "Robotics", "Embedded C++"],
};

export const education: Entry[] = [
  {
    when: "2021 — 2026",
    title: "B.Eng. Mechatronics Engineering, First Class",
    org: "Federal University of Technology, Minna",
    points: [
      "CGPA 4.70 / 5.00, consistently among the top students in the department",
      "VC Academic Merit List five years running, from 100 to 500 Level",
      "Final-year project: Design and Implementation of a Multi-Sensor Soil Monitoring and LoRa Communication System for Precision Farming Applications",
      "Coursework: Embedded Systems, Control Systems, Robotics and Automation, Digital Electronics, MEMS, Machine Learning, Signal Processing",
    ],
  },
  {
    when: "2014 — 2020",
    title: "WASSCE",
    org: "Flora College, Ilorin",
    points: ["Passed every subject with A to C grades, including English Language and Mathematics"],
  },
];

export const certifications = [
  "Embedded Systems Design",
  "Solidity and Blockchain Development",
  "MATLAB Onramp, Fundamentals and Control (MathWorks, 2024)",
  "Deep Learning with PyTorch",
  "Machine Learning: supervised and unsupervised",
  "Data Science Pipeline",
  "Web Development: HTML, CSS, Flask",
  "Web3 and Blockchain Technologies",
  "NITDA/NCAIR Technical Internship (certificate pending)",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Embedded and hardware", items: ["Arduino", "ESP32", "STM32", "Raspberry Pi", "NodeMCU", "LoRa (SX1278)", "MPU6050 IMU", "PID control", "PCB design (KiCad)", "Sensors and motors"] },
  { group: "AI and machine learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "YOLO", "OpenCV", "LSTM", "RAG", "CNNs"] },
  { group: "Data science", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "EDA", "Feature engineering"] },
  { group: "Programming", items: ["Python", "C++", "C#", "JavaScript", "Solidity", "HTML/CSS", "Flask"] },
  { group: "Engineering software", items: ["MATLAB", "KiCad", "Proteus", "AutoCAD", "Autodesk Fusion", "Photoshop"] },
  { group: "Languages", items: ["English (professional)", "Yoruba (native)"] },
];

export const contact = {
  heading: "Let's build something smart together.",
  body: "I'm open to graduate and junior roles in embedded systems, controls, robotics and IoT, with applied AI/ML as a supporting strength. I'm based in Ilorin, Nigeria, and looking at Lagos-area, remote and international opportunities. Email is the fastest way to reach me. References are available on request.",
};

export const sections = [
  { id: "glance", label: "At a glance" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
