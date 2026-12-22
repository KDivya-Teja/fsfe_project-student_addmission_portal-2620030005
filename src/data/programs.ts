import { EngineeringBranch, ProgramInfo } from '../types/application';

export const ENGINEERING_BRANCHES: EngineeringBranch[] = [
  'Computer Science & Engineering (CSE)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering (ME)',
];

/**
 * Four core undergraduate B.Tech engineering programs offered at Northbridge University.
 * All photographs are real, public-source photographs from Pexels.
 */
export const PROGRAMS: ProgramInfo[] = [
  {
    id: 'cse',
    code: 'B.Tech · CSE',
    name: 'Computer Science & Engineering (CSE)',
    shortTitle: 'Computer Science & Engineering',
    degree: 'Bachelor of Technology',
    duration: '4 Years · 8 Semesters',
    summary:
      'Foundations in algorithms, software architecture, operating systems, databases, and applied machine intelligence.',
    overview:
      'The Computer Science & Engineering program combines rigorous mathematical foundations with hands-on software design. Students progress from core programming and data structures to distributed systems, computer networks, compiler principles, and human-centered software engineering through weekly lab practicums and capstone design courses.',
    imageUrl:
      'https://images.pexels.com/photos/5530447/pexels-photo-5530447.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'University students collaborating at desktop workstations inside a computer laboratory',
    imageCredit: 'Photo via Pexels',
    coreSubjects: [
      'Data Structures & Algorithm Analysis',
      'Computer Organization & Operating Systems',
      'Database Management & Information Systems',
      'Computer Networks & Distributed Computing',
      'Software Engineering & Web Architecture',
      'Introduction to Artificial Intelligence',
    ],
    laboratories: [
      'Systems & Operating Environments Lab',
      'Algorithms & Software Design Studio',
      'Networks, Security & Cloud Practice Lab',
    ],
    eligibilityNote:
      'Requires 10+2 (Intermediate) completion with Physics and Mathematics as compulsory subjects and a minimum aggregate of 55%.',
    focusAreas: [
      'Software Architecture & Full-Stack Engineering',
      'Systems Programming & Cloud Infrastructure',
      'Data Engineering & Applied Machine Learning',
    ],
  },
  {
    id: 'ece',
    code: 'B.Tech · ECE',
    name: 'Electronics & Communication Engineering (ECE)',
    shortTitle: 'Electronics & Communication Engineering',
    degree: 'Bachelor of Technology',
    duration: '4 Years · 8 Semesters',
    summary:
      'Study analog and digital circuits, embedded systems, signal processing, VLSI fundamentals, and wireless communications.',
    overview:
      'Electronics & Communication Engineering bridges physical semiconductor hardware and modern digital communication systems. Students design and test real circuit boards, program microcontrollers, analyze communication signals, and explore optical and wireless network fundamentals in dedicated electronics workbenches.',
    imageUrl:
      'https://images.pexels.com/photos/163125/board-printed-circuit-board-computer-electronics-163125.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Close-up photograph of a green printed circuit board with soldered electronic components',
    imageCredit: 'Photo via Pexels',
    coreSubjects: [
      'Analog & Digital Electronic Circuits',
      'Signals, Systems & Digital Signal Processing',
      'Microprocessors & Embedded Systems Design',
      'Communication Theory & Wireless Networks',
      'VLSI Design & Semiconductor Devices',
      'Electromagnetic Fields & Antenna Basics',
    ],
    laboratories: [
      'Analog & Digital Circuits Workbench Lab',
      'Embedded Microcontrollers & IoT Lab',
      'Digital Signal Processing & RF Studio',
    ],
    eligibilityNote:
      'Requires 10+2 (Intermediate) completion with Physics, Chemistry, and Mathematics and a minimum aggregate of 55%.',
    focusAreas: [
      'Embedded Firmware & Hardware Prototyping',
      'VLSI & Integrated Circuit Verification',
      'Telecommunications & Signal Systems',
    ],
  },
  {
    id: 'eee',
    code: 'B.Tech · EEE',
    name: 'Electrical & Electronics Engineering (EEE)',
    shortTitle: 'Electrical & Electronics Engineering',
    degree: 'Bachelor of Technology',
    duration: '4 Years · 8 Semesters',
    summary:
      'Focus on electrical machines, power systems, control engineering, power electronics, and sustainable energy grids.',
    overview:
      'Electrical & Electronics Engineering trains students to analyze, build, and safeguard electrical energy infrastructure alongside modern control and power conversion electronics. Coursework blends circuit theory, rotating machinery, grid stability, and instrumentation with practical bench testing and safety training.',
    imageUrl:
      'https://images.pexels.com/photos/9242887/pexels-photo-9242887.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Electrical engineering student testing wiring and circuits with diagnostic instruments in a lab',
    imageCredit: 'Photo via Pexels',
    coreSubjects: [
      'Network Analysis & Electromagnetic Theory',
      'Electrical Machines & Transformers',
      'Power Generation, Transmission & Protection',
      'Control Systems & Industrial Instrumentation',
      'Power Electronics & Electric Drives',
      'Renewable Energy Integration Fundamentals',
    ],
    laboratories: [
      'Electrical Machines & High-Voltage Lab',
      'Control Systems & Instrumentation Lab',
      'Power Electronics & Microgrid Simulation Lab',
    ],
    eligibilityNote:
      'Requires 10+2 (Intermediate) completion with Physics, Chemistry, and Mathematics and a minimum aggregate of 55%.',
    focusAreas: [
      'Smart Grid & Power Distribution Systems',
      'Industrial Control & Automation Engineering',
      'Power Conversion & Electric Mobility Systems',
    ],
  },
  {
    id: 'me',
    code: 'B.Tech · ME',
    name: 'Mechanical Engineering (ME)',
    shortTitle: 'Mechanical Engineering',
    degree: 'Bachelor of Technology',
    duration: '4 Years · 8 Semesters',
    summary:
      'Explore thermodynamics, solid mechanics, CAD/CAM modeling, manufacturing processes, and electromechanical design.',
    overview:
      'Mechanical Engineering grounds students in physical principles that govern motion, heat, materials, and manufacturing. From engineering drawing and metrology to fluid mechanics, thermal systems, and computer-aided fabrication, students translate analytical calculations into working physical prototypes.',
    imageUrl:
      'https://images.pexels.com/photos/9242841/pexels-photo-9242841.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Mechanical engineering students examining fabricated components in an engineering workshop',
    imageCredit: 'Photo via Pexels',
    coreSubjects: [
      'Engineering Mechanics & Strength of Materials',
      'Thermodynamics & Heat Transfer',
      'Fluid Mechanics & Hydraulic Machinery',
      'Manufacturing Technology & Metrology',
      'Kinematics, Dynamics & Machine Design',
      'CAD/CAM & Introduction to Mechatronics',
    ],
    laboratories: [
      'Thermal Engineering & Fluid Dynamics Lab',
      'Manufacturing, Machining & Metrology Workshop',
      'CAD/CAM & Mechatronics Prototyping Studio',
    ],
    eligibilityNote:
      'Requires 10+2 (Intermediate) completion with Physics, Chemistry, and Mathematics and a minimum aggregate of 55%.',
    focusAreas: [
      'Product Design & Computer-Aided Engineering',
      'Thermal, Energy & Propulsion Systems',
      'Precision Manufacturing & Robotics',
    ],
  },
];
