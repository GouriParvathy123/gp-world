// Professional facts: supplied résumé. Interests: supplied project specification.
// Keep original documents and the detailed provenance report in ignored private/.
export const profile = {
  name: 'Gouri Parvathy',
  fullName: 'Gouri Parvathy P. R.',
  title: 'Software Engineer & Creative Explorer',
  location: 'Bengaluru, India',
  email: 'prgouriparvathy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gouri-parvathy-p-r-4257b9387/',
  github: 'https://github.com/GouriParvathy123t',
  intro: 'I build connected systems, bring devices to life in software, and make room for a little creative exploration.',
  publicResume: '/gouri-parvathy-resume.pdf' as string | null,
};

export const experience = [
  { role: 'Software Engineer', company: 'Doppelio Technologies', period: 'Sep 2025 — Present', start: '2025-09', type: 'Full-time',
    summary: 'Bringing connected healthcare devices into a virtual world.',
    points: ['Build Python simulations of healthcare devices to support validation without relying entirely on physical hardware.', 'Design MQTT communication workflows for virtual devices.', 'Investigate production issues through telemetry, distributed logs and infrastructure monitoring.', 'Develop an observability pipeline with Telegraf, InfluxDB and Grafana, and collaborate across engineering teams on device validation and deployments.'],
    tools: ['Python', 'MQTT', 'Telegraf', 'InfluxDB', 'Grafana'] },
  { role: 'Product R&D Intern', company: 'Doppelio Technologies', period: 'Jan — Aug 2025', start: '2025-01', type: 'Internship',
    summary: 'Making Bluetooth devices configurable, reusable and virtual.',
    points: ['Developed a configurable Python framework for BLE device virtualisation using Google’s Bumble Bluetooth Stack.', 'Built advertising, pairing, commissioning and connection lifecycle workflows.', 'Designed JSON-driven specifications for reusable virtual device configurations.'],
    tools: ['Python', 'BLE', 'Bumble', 'JSON'] },
  { role: 'Software Intern', company: 'LTM', period: 'Aug — Nov 2023', start: '2023-08', type: 'Internship',
    summary: 'Exploring the services and signals of nearby devices.',
    points: ['Developed an Android application for BLE device discovery and communication.', 'Automated Bluetooth service and characteristic generation from YAML specifications with Python.'],
    tools: ['Android Studio', 'BLE', 'Python', 'YAML'] },
];

export const skills = [
  { name: 'Languages', items: ['Python', 'Java', 'C', 'SQL', 'Kotlin · project'] },
  { name: 'Connected systems', items: ['Device virtualisation', 'IoT simulation', 'Bluetooth Low Energy', 'MQTT', 'AMQP', 'Healthcare integration'] },
  { name: 'Observability & testing', items: ['Grafana', 'InfluxDB', 'Telegraf', 'Performance testing', 'Integration testing', 'Debugging'] },
  { name: 'Tools & environments', items: ['Docker', 'Linux', 'Git', 'VS Code', 'Postman', 'MQTTX', 'Android Studio'] },
];

export type Project = {
  slug: string; number: string; title: string; shortTitle: string; category: string;
  context: string; description: string; tools: string[]; kind: 'ble' | 'crop' | 'security';
  problem: string; approach: string[]; architecture: string[]; result: string; scope: string;
};
export const projects: Project[] = [
  { slug: 'bluetooth-low-energy-discoverer', number: '01', title: 'The invisible, made discoverable.', shortTitle: 'BLE Discoverer', category: 'Connected devices', context: 'Industrial internship · LTIMINDTREE', kind: 'ble',
    description: 'An Android application that discovers nearby Bluetooth Low Energy devices and explores the services behind their signals.',
    tools: ['Kotlin', 'Android Studio', 'BLE', 'Python', 'YAML'],
    problem: 'BLE devices expose services and characteristics that need to be discovered and inspected. This internship project focused on making that exploration accessible through an Android application.',
    approach: ['Discover nearby BLE devices and establish secure connections.', 'Explore GATT services and characteristics through the ATT protocol.', 'Generate Java classes from Bluetooth YAML specifications using Python to display services and characteristics.'],
    architecture: ['BLE peripheral', 'Android discovery', 'GATT / ATT inspection', 'Device analysis'],
    result: 'Implemented device discovery, connection and GATT exploration, supported by specification-driven class generation.',
    scope: 'The résumé supplies the feature scope. Source code, application screenshots, evaluation metrics and a public repository were not supplied.' },
  { slug: 'smart-crop-selection', number: '02', title: 'Listening to the land.', shortTitle: 'Smart Crop Selection', category: 'IoT & machine learning', context: 'Semester project · VIT Vellore', kind: 'crop',
    description: 'An ESP32-based system that connects environmental sensor readings with machine learning to recommend suitable crops.',
    tools: ['ESP32', 'IoT', 'Environmental sensors', 'Machine learning'],
    problem: 'Crop selection depends on environmental conditions. This semester project explored using live sensor data alongside a crop recommendation dataset to inform that decision.',
    approach: ['Collect real-time environmental information using an ESP32-based IoT system.', 'Use environmental data together with a crop recommendation dataset.', 'Apply machine learning techniques to recommend suitable crops.'],
    architecture: ['Environmental sensors', 'ESP32', 'Crop dataset + ML', 'Crop recommendation'],
    result: 'Built an IoT crop recommendation system linking live environmental data and machine learning.',
    scope: 'The source does not name the sensor models, training algorithm, deployment platform or model accuracy. The system diagram is a conceptual overview.' },
  { slug: 'iot-anti-theft-detector', number: '03', title: 'A small signal. A timely alert.', shortTitle: 'Anti-Theft Detector', category: 'IoT & sensing', context: 'Semester project · VIT Vellore', kind: 'security',
    description: 'A connected security system that detects unauthorised movement, triggers a siren and sends smartphone notifications.',
    tools: ['IoT', 'Motion detection', 'Smartphone notifications'],
    problem: 'A movement alert is useful when it can both draw immediate attention locally and reach someone away from the device.',
    approach: ['Detect unauthorised movement.', 'Trigger an audible siren when movement is detected.', 'Send an instant notification to a smartphone.'],
    architecture: ['Movement', 'Detection', 'Local siren', 'Smartphone alert'],
    result: 'Implemented motion-triggered local alarms and smartphone notifications.',
    scope: 'Hardware, notification service and benchmark methodology were not supplied. An ambiguous response-time percentage in the résumé is intentionally omitted.' },
];

export const education = [
  { year: '2021 — 2025', title: 'B.Tech · Electronics & Communication Engineering', institution: 'Vellore Institute of Technology, Vellore', detail: 'CGPA 8.09' },
  { year: '2019 — 2021', title: 'Higher Secondary · 12th Grade', institution: 'R V P U College, Jayanagar, Bengaluru', detail: '99%' },
  { year: '2016 — 2019', title: 'Secondary · 10th Grade', institution: 'Carmel School, Bengaluru', detail: '96.6%' },
];
export const certifications = [
  { title: 'AI for Everyone', issuer: 'DeepLearning.AI · Coursera', category: 'AI foundations' },
  { title: 'Generative AI: Prompt Engineering Basics', issuer: 'IBM · Coursera', category: 'Generative AI' },
  { title: 'Generative AI: Introduction and Applications', issuer: 'IBM · Coursera', category: 'Generative AI' },
  { title: 'Business Analytics and Text Mining Using Python', issuer: 'NPTEL', category: 'Data & Python' },
  { title: 'Enhancing Soft Skills and Personality', issuer: 'NPTEL', category: 'Communication' },
];
export const achievements = ['Java · HackerRank Gold Badge', 'Python · HackerRank Gold Badge'];
export const interests = ['Artificial intelligence', 'Generative AI', 'Agentic AI', 'Software architecture', 'Connected devices'];
export const creative = [
  { id: 'painting', title: 'Colour, without a compiler.', label: 'Painting & gouache', description: 'A space for painting, drawing and the pleasure of making something by hand.', note: 'Decorative colour study · original artworks to be added', className: 'paint-study' },
  { id: 'photography', title: 'Noticing the in-between.', label: 'Photography', description: 'Finding composition in everyday light, shapes and quiet details.', note: 'Decorative light study · personal photographs to be added', className: 'photo-study' },
  { id: 'dance', title: 'Another kind of rhythm.', label: 'Dance & movement', description: 'A trained classical dancer with 16+ years of experience, and 90% in the Bharatanatyam Junior Karnataka Board examination.', note: 'Typographic movement study · dance media to be added', className: 'dance-study' },
];
export const navigation = [
  { href: '/about', label: 'About' }, { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' }, { href: '/lab', label: 'Lab' },
  { href: '/creative', label: 'Creative' }, { href: '/learning', label: 'Learning' },
];
