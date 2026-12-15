// All of the portfolio's content lives in this one file.
// Edit it to update the site; no component needs to change.

export type Entry = {
  when: string;
  title: string;
  org: string;
  points: string[];
  tags?: string[];
};

export type Project = {
  name: string;
  meta: string;
  metric: string;
  metricLabel: string;
  summary: string;
  points: string[];
  tags: string[];
  color: string;
  featured?: boolean;
};

export const profile = {
  name: "Abdulrauf Abdulrauf",
  initials: "AA",
  role: "Mechatronics Engineer",
  location: "Ilorin, Nigeria",
  status: "Open to graduate trainee and full-time roles",
  pitch: {
    before: "I build ",
    em1: "embedded systems",
    middle: ", robots and IoT devices, and the ",
    em2: "machine learning",
    after: " that makes them smarter.",
  },
  sidebarBlurb:
    "Embedded systems, AI and machine learning, control systems and IoT. First Class B.Eng., FUT Minna.",
  email: "abdulrahuf77750@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/abdulrauf-abdulrauf-67877a247",
    github: "https://github.com/Abdulrahuf7775",
    // Put the PDF at public/cv.pdf and set this to "/cv.pdf".
    cv: null as string | null,
  },
  // Put a photo at public/hero.jpg and set this to "/hero.jpg".
  // Until then the illustrated landscape is shown.
  heroImage: null as string | null,
  // Put a headshot at public/avatar.jpg and set this to "/avatar.jpg".
  avatar: null as string | null,
};

export const glance = {
  big: {
    value: "4.70",
    unit: "/5.00",
    label:
      "First Class B.Eng. in Mechatronics Engineering, Federal University of Technology, Minna. On the VC Academic Merit List every year from 100 to 500 Level.",
  },
  stats: [
    { value: "96", unit: "%", label: "Accuracy of my LSTM soil-health model in field tests" },
    { value: "2", label: "Internships at NNPC and NITDA/NCAIR" },
    { value: "9", label: "Engineering projects built" },
    { value: "1", label: "Conference paper on robotics" },
  ],
};

export const about = {
  lead: "I build machines that sense, decide and act, from the circuit board up to the AI model.",
  // **bold** marks highlighted phrases.
  paragraphs: [
    "I'm a **Mechatronics Engineering graduate** from the Federal University of Technology, Minna, where I finished with a **First Class (CGPA 4.70/5.00)**. My work sits where hardware meets intelligence: I wire up the sensors, write the firmware, tune the controllers, and then train the models that turn raw readings into decisions.",
    "My final-year project is a good example. I built a soil-monitoring system that reads moisture, temperature, pH and nutrients, sends the data over long-range LoRa radio, and uses an **LSTM model to predict soil health with 96% accuracy**. Before that I led the team behind a **self-balancing delivery robot**, which became a conference paper presented at the LSU African in Research Program 2.0.",
    "I've also worked in industry, first in the **Automation Department at NNPC**, then as a technical intern at **NITDA's National Centre for Artificial Intelligence and Robotics**, where I worked on sports analytics and weather forecasting.",
    "I'm now looking for graduate trainee or full-time roles in **embedded systems, AI/ML or control engineering**. Outside work, you'll find me tinkering with DIY electronics, analysing football stats, or working through maths challenges.",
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
    name: "Multi-Sensor Soil Monitoring with LoRa and LSTM Prediction",
    meta: "2026 · Final-year project",
    metric: "96%",
    metricLabel: "prediction accuracy",
    summary: "A precision-farming system that measures what's happening in the soil and predicts what will happen next.",
    points: [
      "Built the sensor node with soil moisture, temperature, pH and NPK sensors, with every reading tagged by its location",
      "Sent the data over LoRa radio to a remote gateway, so the system covers large farms without Wi-Fi",
      "Trained an LSTM model with a retrieval-augmented (RAG) layer to forecast moisture levels, suggest irrigation schedules and estimate crop yield",
      "In field tests the hardware read every soil parameter accurately and the model reached 96% accuracy",
    ],
    tags: ["LoRa SX1278", "Embedded C++", "LSTM", "RAG", "IoT"],
    color: "#5eead4",
    featured: true,
  },
  {
    name: "Self-Balancing Delivery Robot",
    meta: "2024 — 2026 · Team leader",
    metric: "PID",
    metricLabel: "control, conference paper",
    summary: "A three-wheeled robot that keeps itself upright as it moves, built for small deliveries.",
    points: [
      "Built it on an Arduino Uno with an MPU6050 motion sensor and an L298N motor driver",
      "Wrote and optimised the embedded C++ firmware, and calibrated the sensor so the robot always knows its exact tilt",
      "Tuned a PID controller that keeps it stable on flat and slightly uneven ground",
      "Led a team of 5+ students from concept to a paper presented at the LSU African in Research Program 2.0",
    ],
    tags: ["Arduino", "MPU6050", "PID", "C++"],
    color: "#818cf8",
    featured: true,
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
      "Final-year project: Multi-Sensor Soil Monitoring and LoRa Communication System for Precision Farming, with an LSTM model for prediction",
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
  { group: "Embedded and hardware", items: ["Arduino", "ESP32", "STM32", "Raspberry Pi", "NodeMCU", "LoRa (SX1278)", "MPU6050 IMU", "PID control", "PCB design", "Sensors and motors"] },
  { group: "AI and machine learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "YOLO", "OpenCV", "LSTM", "RAG", "CNNs"] },
  { group: "Data science", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "EDA", "Feature engineering"] },
  { group: "Programming", items: ["Python", "C++", "C#", "JavaScript", "Solidity", "HTML/CSS", "Flask"] },
  { group: "Engineering software", items: ["MATLAB", "Proteus", "AutoCAD", "Autodesk Fusion", "Photoshop"] },
  { group: "Languages", items: ["English (professional)", "Yoruba (native)"] },
];

export const contact = {
  heading: "Let's build something smart together.",
  body: "I'm open to graduate trainee and full-time roles in embedded systems, AI/ML and control engineering. Email is the fastest way to reach me. I'm based in Ilorin, Kwara State, Nigeria. References are available on request.",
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
