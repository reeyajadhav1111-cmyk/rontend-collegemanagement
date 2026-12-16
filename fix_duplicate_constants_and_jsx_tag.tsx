import React, { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap, BookOpen, Users, Calendar, Bell, Search, Sun, Moon,
  Menu, X, ChevronRight, ArrowRight, Award, Building2, MapPin, Phone,
  Mail, Clock, CheckCircle2, AlertCircle, XCircle, Plus, Edit3, Eye,
  Download, Upload, FileText, CreditCard, DollarSign, TrendingUp,
  Layers, ShieldCheck, Sparkles, LogOut, LogIn, UserCheck, Filter,
  Check, Printer, ExternalLink, Laptop, Briefcase, Cpu, Palette,
  BookMarked, Library, Trophy, Lightbulb, Send, BarChart3, PieChart
} from 'lucide-react';

// ============================================================================
// INITIAL REALISTIC MOCK DATA (Pre-populated Indian/Global University Dataset)
// ============================================================================

const INITIAL_STUDENTS = [
  {
    id: 'AU-2026-1042',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@aurelia.edu',
    phone: '+91 98201 44102',
    department: 'Computer Science & AI',
    program: 'B.Tech CSE (AI & ML)',
    semester: 'Sem 6',
    rollNo: '23CSE014',
    attendance: 92,
    cgpa: 9.14,
    status: 'Active',
    guardian: 'Rajesh Sharma',
    address: 'Powai, Mumbai, Maharashtra',
    avatarColor: 'from-indigo-500 to-purple-600'
  },
  {
    id: 'AU-2026-1043',
    name: 'Ananya Deshmukh',
    email: 'ananya.d@aurelia.edu',
    phone: '+91 98332 78190',
    department: 'Computer Science & AI',
    program: 'B.Tech CSE (AI & ML)',
    semester: 'Sem 6',
    rollNo: '23CSE022',
    attendance: 96,
    cgpa: 9.48,
    status: 'Active',
    guardian: 'Vikram Deshmukh',
    address: 'Bandra West, Mumbai, Maharashtra',
    avatarColor: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'AU-2026-1044',
    name: 'Rohan Kulkarni',
    email: 'rohan.k@aurelia.edu',
    phone: '+91 97654 33210',
    department: 'Business & Management',
    program: 'MBA Tech Management',
    semester: 'Sem 4',
    rollNo: '24MBA009',
    attendance: 84,
    cgpa: 8.42,
    status: 'Active',
    guardian: 'Suresh Kulkarni',
    address: 'Kothrud, Pune, Maharashtra',
    avatarColor: 'from-amber-500 to-orange-600'
  },
  {
    id: 'AU-2026-1045',
    name: 'Meera Nair',
    email: 'meera.nair@aurelia.edu',
    phone: '+91 99204 11982',
    department: 'Core Engineering',
    program: 'B.Tech Robotics & Automation',
    semester: 'Sem 6',
    rollNo: '23ROB007',
    attendance: 89,
    cgpa: 8.85,
    status: 'Active',
    guardian: 'Krishnan Nair',
    address: 'Andheri East, Mumbai, Maharashtra',
    avatarColor: 'from-sky-500 to-blue-600'
  },
  {
    id: 'AU-2026-1046',
    name: 'Kabir Malhotra',
    email: 'kabir.m@aurelia.edu',
    phone: '+91 98111 65432',
    department: 'Computer Science & AI',
    program: 'B.Tech CSE (AI & ML)',
    semester: 'Sem 6',
    rollNo: '23CSE041',
    attendance: 73,
    cgpa: 7.65,
    status: 'Probation',
    guardian: 'Sanjay Malhotra',
    address: 'Juhu, Mumbai, Maharashtra',
    avatarColor: 'from-rose-500 to-pink-600'
  },
  {
    id: 'AU-2026-1047',
    name: 'Diya Patel',
    email: 'diya.patel@aurelia.edu',
    phone: '+91 98980 22319',
    department: 'Liberal Arts & Design',
    program: 'B.Des Interaction Design',
    semester: 'Sem 4',
    rollNo: '24DES018',
    attendance: 94,
    cgpa: 9.21,
    status: 'Active',
    guardian: 'Nilesh Patel',
    address: 'Thane West, Maharashtra',
    avatarColor: 'from-violet-500 to-fuchsia-600'
  }
];

const INITIAL_FACULTY = [
  {
    id: 'AU-FAC-101',
    name: 'Dr. Priya Nair',
    email: 'priya.nair@aurelia.edu',
    phone: '+91 98200 11223',
    department: 'Computer Science & AI',
    designation: 'Professor & HOD',
    qualification: 'Ph.D. (IIT Bombay)',
    experience: '14 Years',
    subjects: ['Deep Learning & Neural Nets', 'Advanced Algorithms'],
    status: 'Active'
  },
  {
    id: 'AU-FAC-102',
    name: 'Prof. Arjun Mehta',
    email: 'arjun.mehta@aurelia.edu',
    phone: '+91 98200 44556',
    department: 'Computer Science & AI',
    designation: 'Associate Professor',
    qualification: 'M.Tech (IISc Bangalore)',
    experience: '9 Years',
    subjects: ['Distributed Cloud Systems', 'Operating Systems'],
    status: 'Active'
  },
  {
    id: 'AU-FAC-103',
    name: 'Dr. Kavita Joshi',
    email: 'kavita.joshi@aurelia.edu',
    phone: '+91 98200 77889',
    department: 'Business & Management',
    designation: 'Professor',
    qualification: 'Ph.D. (IIM Ahmedabad)',
    experience: '16 Years',
    subjects: ['Financial Analytics', 'Strategic Management'],
    status: 'Active'
  },
  {
    id: 'AU-FAC-104',
    name: 'Dr. Siddharth Verma',
    email: 'siddharth.v@aurelia.edu',
    phone: '+91 98200 99001',
    department: 'Core Engineering',
    designation: 'Associate Professor',
    qualification: 'Ph.D. (TU Munich)',
    experience: '11 Years',
    subjects: ['Autonomous Control Systems', 'Industrial IoT'],
    status: 'Active'
  },
  {
    id: 'AU-FAC-105',
    name: 'Prof. Nandini Rao',
    email: 'nandini.rao@aurelia.edu',
    phone: '+91 98200 33445',
    department: 'Liberal Arts & Design',
    designation: 'Assistant Professor',
    qualification: 'M.Des (NID Ahmedabad)',
    experience: '7 Years',
    subjects: ['Human-Computer Interaction', 'Design Thinking'],
    status: 'On Leave'
  }
];

const INITIAL_COURSES = [
  {
    code: 'CS-401',
    title: 'B.Tech in Computer Science & AI',
    level: 'UG',
    department: 'Computer Science & AI',
    duration: '4 Years (8 Semesters)',
    seats: 180,
    feesPerYear: '₹1,85,000',
    eligibility: '10+2 with Physics, Maths & min 75% aggregate + JEE/AU-EAT',
    highlights: ['NVIDIA DGX AI Lab Access', '100% Paid Summer Internships', 'Google Cloud & AWS Curriculum'],
    syllabus: [
      'Sem 1-2: Engineering Mathematics, Data Structures, Python & C++ Programming, Digital Logic',
      'Sem 3-4: Design & Analysis of Algorithms, Operating Systems, DBMS, Probability & Statistics',
      'Sem 5-6: Machine Learning, Deep Neural Networks, Distributed Cloud Systems, Natural Language Processing',
      'Sem 7-8: Generative AI Systems, Capstone Industry Thesis, Edge AI & MLOps'
    ]
  },
  {
    code: 'MBA-502',
    title: 'MBA in Technology & Product Management',
    level: 'PG',
    department: 'Business & Management',
    duration: '2 Years (4 Trimesters)',
    seats: 120,
    feesPerYear: '₹2,40,000',
    eligibility: 'Bachelor’s Degree with min 60% + CAT / GMAT / AU-MAT',
    highlights: ['Harvard Business Case Method', 'Venture Studio Incubation', 'Global Immersion Module'],
    syllabus: [
      'Year 1: Managerial Economics, Corporate Finance, Product Strategy, Data-Driven Marketing',
      'Year 2: FinTech & Digital Transformation, Venture Capital, Leadership Lab, Live Corporate Consulting'
    ]
  },
  {
    code: 'RO-305',
    title: 'B.Tech in Robotics & Autonomous Systems',
    level: 'UG',
    department: 'Core Engineering',
    duration: '4 Years (8 Semesters)',
    seats: 90,
    feesPerYear: '₹1,75,000',
    eligibility: '10+2 with PCM (min 70%) + JEE Main / MHT-CET / AU-EAT',
    highlights: ['KUKA Industrial Robotics Cell', 'Drone & UAV Testing Arena', 'Formula Student Team'],
    syllabus: [
      'Sem 1-2: Kinematics, Engineering Mechanics, Embedded C, Electronics & Sensors',
      'Sem 3-4: Microcontrollers, Control Theory, CAD/CAM Simulation, Signal Processing',
      'Sem 5-6: Computer Vision for Robotics, ROS2 Navigation, Industrial IoT',
      'Sem 7-8: Swarm Robotics, Autonomous Vehicles Capstone'
    ]
  },
  {
    code: 'DS-610',
    title: 'M.Tech in Data Science & Quantum Computing',
    level: 'PG',
    department: 'Computer Science & AI',
    duration: '2 Years (4 Semesters)',
    seats: 60,
    feesPerYear: '₹1,95,000',
    eligibility: 'B.E./B.Tech or M.Sc. in CS/IT/Maths with min 65% + GATE',
    highlights: ['IBM Quantum Network Partner', 'Research Assistantship Stipend', 'IEEE Publication Track'],
    syllabus: [
      'Sem 1-2: Statistical Inference, Big Data Engineering, Quantum Algorithms & Qiskit',
      'Sem 3-4: Reinforcement Learning, Dissertation & Industry R&D Residency'
    ]
  },
  {
    code: 'ID-204',
    title: 'B.Des in UI/UX & Interaction Design',
    level: 'UG',
    department: 'Liberal Arts & Design',
    duration: '4 Years (8 Semesters)',
    seats: 60,
    feesPerYear: '₹1,65,000',
    eligibility: '10+2 in any stream (min 60%) + UCEED / Aurelia Design Studio Test',
    highlights: ['AR/VR Spatial Computing Lab', 'Portfolio-First Pedagogy', 'Design Thinking Bootcamp'],
    syllabus: [
      'Sem 1-2: Visual Grammar, Typography, Sketching, Cognitive Psychology',
      'Sem 3-4: Design Systems, Prototyping, User Research, Micro-interactions',
      'Sem 5-8: Spatial UI (XR), Service Design, Industry Design Studio'
    ]
  },
  {
    code: 'DIP-108',
    title: 'PG Diploma in Full-Stack Cloud & DevOps',
    level: 'Diploma',
    department: 'Computer Science & AI',
    duration: '1 Year (2 Semesters)',
    seats: 80,
    feesPerYear: '₹95,000',
    eligibility: 'Graduate in any discipline with basic programming aptitude',
    highlights: ['Kubernetes & Terraform Labs', 'Weekend & Hybrid Flexibility', 'Placement Assistance'],
    syllabus: [
      'Sem 1: Modern React & TypeScript, Node.js Microservices, PostgreSQL & Redis',
      'Sem 2: Docker, Kubernetes, CI/CD Pipelines, AWS Solutions Architect Prep'
    ]
  }
];

const INITIAL_NOTICES = [
  {
    id: 'NOT-01',
    title: 'End-Semester Theory & Practical Examination Schedule (Winter 2026)',
    category: 'Exams',
    date: 'Dec 14, 2026',
    author: 'Controller of Examinations',
    priority: 'High',
    content: 'The End-Semester Examinations for all UG and PG programs at Aurelia University will commence from January 12, 2027. Hall tickets can be downloaded from the Student Portal starting January 4, 2027. Students must ensure minimum 75% attendance and zero fee dues.'
  },
  {
    id: 'NOT-02',
    title: 'AURELIA TECHFEST 2027: National Hackathon & Robotics Expo Registrations Open',
    category: 'Events',
    date: 'Dec 12, 2026',
    author: 'Student Council & Innovation Cell',
    priority: 'Normal',
    content: 'Gear up for Western India’s largest student-run tech festival at Aurelia University! Featuring a 36-hour AI Hackathon with ₹5,00,000 prize pool, RoboWars, and keynote sessions by industry founders. Team registrations close on December 28.'
  },
  {
    id: 'NOT-03',
    title: 'Circular: Winter Vacation & Library Extended Reading Room Hours',
    category: 'Circulars',
    date: 'Dec 10, 2026',
    author: 'Office of the Registrar',
    priority: 'Normal',
    content: 'The Central Digital Library and AI Compute Labs will remain open 24x7 during the exam preparation window. Evening shuttle buses to Powai and Thane stations will operate at 9:30 PM and 11:00 PM.'
  },
  {
    id: 'NOT-04',
    title: 'Campus Placement Drive: Microsoft, Atlassian & Razorpay Pre-Placement Talks',
    category: 'Placements',
    date: 'Dec 08, 2026',
    author: 'Training & Placement Cell',
    priority: 'High',
    content: 'Final-year students with CGPA >= 7.5 are invited to register for the upcoming Tier-1 Product Engineering recruitment drive scheduled in Auditorium A.'
  }
];

const INITIAL_TIMETABLE = [
  { id: 'TT-1', day: 'Monday', time: '09:30 - 10:30', subject: 'Deep Learning & Neural Nets', code: 'CS-601', faculty: 'Dr. Priya Nair', room: 'Lab 402 (AI Block)', dept: 'Computer Science & AI' },
  { id: 'TT-2', day: 'Monday', time: '11:00 - 12:00', subject: 'Distributed Cloud Systems', code: 'CS-603', faculty: 'Prof. Arjun Mehta', room: 'Room 305', dept: 'Computer Science & AI' },
  { id: 'TT-3', day: 'Monday', time: '14:00 - 16:00', subject: 'NVIDIA DGX Practical Lab', code: 'CS-601L', faculty: 'Dr. Priya Nair', room: 'Supercompute Center', dept: 'Computer Science & AI' },
  { id: 'TT-4', day: 'Tuesday', time: '10:00 - 11:30', subject: 'Financial Analytics', code: 'MB-402', faculty: 'Dr. Kavita Joshi', room: 'Seminar Hall B', dept: 'Business & Management' },
  { id: 'TT-5', day: 'Wednesday', time: '09:30 - 10:30', subject: 'Advanced Algorithms', code: 'CS-605', faculty: 'Dr. Priya Nair', room: 'Room 301', dept: 'Computer Science & AI' },
  { id: 'TT-6', day: 'Thursday', time: '11:00 - 12:30', subject: 'Autonomous Control Systems', code: 'RO-502', faculty: 'Dr. Siddharth Verma', room: 'Robotics Arena', dept: 'Core Engineering' },
  { id: 'TT-7', day: 'Friday', time: '10:30 - 12:00', subject: 'Human-Computer Interaction', code: 'DS-304', faculty: 'Prof. Nandini Rao', room: 'Design Studio 2', dept: 'Liberal Arts & Design' }
];

const INITIAL_FEES = [
  { id: 'AU-INV-881', studentId: 'AU-2026-1042', studentName: 'Aarav Sharma', rollNo: '23CSE014', program: 'B.Tech CSE (AI & ML)', term: 'Semester 6 Tuition & Lab', amount: 92500, dueDate: '2026-12-20', status: 'Paid', paidDate: '2026-12-02', method: 'UPI / NetBanking' },
  { id: 'AU-INV-882', studentId: 'AU-2026-1043', studentName: 'Ananya Deshmukh', rollNo: '23CSE022', program: 'B.Tech CSE (AI & ML)', term: 'Semester 6 Tuition & Lab', amount: 92500, dueDate: '2026-12-20', status: 'Paid', paidDate: '2026-11-28', method: 'NEFT Transfer' },
  { id: 'AU-INV-883', studentId: 'AU-2026-1044', studentName: 'Rohan Kulkarni', rollNo: '24MBA009', program: 'MBA Tech Management', term: 'Trimester 4 Fee', amount: 120000, dueDate: '2026-12-18', status: 'Pending', paidDate: '-', method: '-' },
  { id: 'AU-INV-884', studentId: 'AU-2026-1045', studentName: 'Meera Nair', rollNo: '23ROB007', program: 'B.Tech Robotics', term: 'Semester 6 Tuition & Lab', amount: 87500, dueDate: '2026-12-20', status: 'Paid', paidDate: '2026-12-05', method: 'Credit Card' },
  { id: 'AU-INV-885', studentId: 'AU-2026-1046', studentName: 'Kabir Malhotra', rollNo: '23CSE041', program: 'B.Tech CSE (AI & ML)', term: 'Semester 6 Tuition & Lab', amount: 92500, dueDate: '2026-11-30', status: 'Overdue', paidDate: '-', method: '-' },
  { id: 'AU-INV-886', studentId: 'AU-2026-1042', studentName: 'Aarav Sharma', rollNo: '23CSE014', program: 'B.Tech CSE (AI & ML)', term: 'Exam & Convocation Fee', amount: 4500, dueDate: '2026-12-28', status: 'Pending', paidDate: '-', method: '-' }
];

const INITIAL_GRADES = [
  { id: 'GR-1', studentId: 'AU-2026-1042', studentName: 'Aarav Sharma', rollNo: '23CSE014', subject: 'Deep Learning & Neural Nets', code: 'CS-601', internal: 28, exam: 64 },
  { id: 'GR-2', studentId: 'AU-2026-1043', studentName: 'Ananya Deshmukh', rollNo: '23CSE022', subject: 'Deep Learning & Neural Nets', code: 'CS-601', internal: 29, exam: 67 },
  { id: 'GR-3', studentId: 'AU-2026-1046', studentName: 'Kabir Malhotra', rollNo: '23CSE041', subject: 'Deep Learning & Neural Nets', code: 'CS-601', internal: 21, exam: 51 },
  { id: 'GR-4', studentId: 'AU-2026-1042', studentName: 'Aarav Sharma', rollNo: '23CSE014', subject: 'Distributed Cloud Systems', code: 'CS-603', internal: 27, exam: 61 },
  { id: 'GR-5', studentId: 'AU-2026-1042', studentName: 'Aarav Sharma', rollNo: '23CSE014', subject: 'Advanced Algorithms', code: 'CS-605', internal: 29, exam: 63 }
];

const INITIAL_MATERIALS = [
  { id: 'MAT-1', title: 'Module 4: Transformer Architectures & Attention Mechanisms', subject: 'Deep Learning & Neural Nets', type: 'Lecture Notes (PDF)', uploadedBy: 'Dr. Priya Nair', date: 'Dec 12, 2026', size: '4.2 MB' },
  { id: 'MAT-2', title: 'Lab Assignment 5: Implementing Raft Consensus in Go', subject: 'Distributed Cloud Systems', type: 'Assignment', uploadedBy: 'Prof. Arjun Mehta', date: 'Dec 10, 2026', size: '1.8 MB' },
  { id: 'MAT-3', title: 'Previous Year Solved Question Bank (2022–2025)', subject: 'Advanced Algorithms', type: 'Exam Prep', uploadedBy: 'Dr. Priya Nair', date: 'Dec 06, 2026', size: '6.5 MB' }
];

// Helper to calculate letter grade & points from total marks (out of 100)
const computeGrade = (total) => {
  if (total >= 90) return { letter: 'O', points: 10, badge: 'emerald' };
  if (total >= 80) return { letter: 'A+', points: 9, badge: 'indigo' };
  if (total >= 70) return { letter: 'A', points: 8, badge: 'sky' };
  if (total >= 60) return { letter: 'B+', points: 7, badge: 'amber' };
  return { letter: 'B', points: 6, badge: 'rose' };
};

// ============================================================================
// REUSABLE UI COMPONENTS (Animated Counter, Status Badge, Modal, Charts)
// ============================================================================

const AnimatedCounter = ({ end, suffix = '', decimals = 0, duration = 1400 }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setValue(easeOut * end);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return (
    <span>
      {decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString()}
      {suffix}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const normalized = (status || '').toLowerCase();
  let styles = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';

  if (['active', 'paid', 'present', 'high', 'o', 'a+'].includes(normalized)) {
    styles = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
  } else if (['pending', 'late', 'on leave', 'normal', 'b+'].includes(normalized)) {
    styles = 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
  } else if (['overdue', 'absent', 'probation', 'b'].includes(normalized)) {
    styles = 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
  } else if (['exams', 'placements', 'ug', 'pg'].includes(normalized)) {
    styles = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
};

const Modal = ({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-xl' }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div
        className={`relative w-full ${maxWidth} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/80">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Theme State (Light / Dark Mode)
  const [darkMode, setDarkMode] = useState(false);

  // Navigation & Auth State
  const [viewMode, setViewMode] = useState('public'); // 'public' | 'dashboard'
  const [publicPage, setPublicPage] = useState('home'); // 'home' | 'about' | 'academics' | 'campus'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Role-Based Portal State ('admin' | 'faculty' | 'student')
  const [currentRole, setCurrentRole] = useState('admin');
  const [dashboardTab, setDashboardTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core Interactive Campus State
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [faculty, setFaculty] = useState(INITIAL_FACULTY);
  const [courses] = useState(INITIAL_COURSES);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [timetable, setTimetable] = useState(INITIAL_TIMETABLE);
  const [fees, setFees] = useState(INITIAL_FEES);
  const [grades, setGrades] = useState(INITIAL_GRADES);
  const [materials, setMaterials] = useState(INITIAL_MATERIALS);
  const [admissionInquiries, setAdmissionInquiries] = useState([
    { id: 'INQ-01', name: 'Siddhi Verma', email: 'siddhi.v@gmail.com', phone: '+91 98219 55110', course: 'B.Tech in Computer Science & AI', date: 'Just now' }
  ]);

  // Toast Notification Banner
  const [toast, setToast] = useState(null);
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3600);
  };

  // Interactive Modals State
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [selectedCourseSyllabus, setSelectedCourseSyllabus] = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [profileModalData, setProfileModalData] = useState(null);

  // Inject Google Fonts (Plus Jakarta Sans & Inter) & Custom Animations
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  // Switch Role Helper
  const enterPortalAs = (role) => {
    setCurrentRole(role);
    setViewMode('dashboard');
    setLoginModalOpen(false);
    setMobileMenuOpen(false);
    if (role === 'admin') setDashboardTab('overview');
    if (role === 'faculty') setDashboardTab('classes');
    if (role === 'student') setDashboardTab('personal');
    triggerToast(`Signed in to ${role.charAt(0).toUpperCase() + role.slice(1)} Portal`);
  };

  // Current logged-in persona details
  const activePersona = useMemo(() => {
    if (currentRole === 'admin') {
      return { name: 'Dr. Vikramaditya Rao', subtitle: 'Dean of Administration', badge: 'Super Admin', initials: 'VR' };
    }
    if (currentRole === 'faculty') {
      return { name: 'Dr. Priya Nair', subtitle: 'Professor & HOD, CSE', badge: 'Faculty ID: AU-FAC-101', initials: 'PN' };
    }
    const stu = students[0]; // Aarav Sharma
    return { name: stu.name, subtitle: `${stu.program} • ${stu.rollNo}`, badge: stu.semester, initials: 'AS' };
  }, [currentRole, students]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div
        style={{ fontFamily: "'Inter', sans-serif" }}
        className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 transition-colors duration-300 selection:bg-indigo-600 selection:text-white"
      >
        <style>{`
          .font-heading { font-family: 'Plus Jakarta Sans', sans-serif; }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn { animation: fadeIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          .animate-float { animation: floatSlow 5s ease-in-out infinite; }
        `}</style>

        {/* Global Toast Feedback */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white shadow-xl border border-slate-700/60 dark:border-indigo-400/40 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-white shrink-0" />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        )}

        {/* ==================================================================
            VIEW 1: PUBLIC-FACING INSTITUTIONAL WEBSITE
           ================================================================== */}
        {viewMode === 'public' ? (
          <div className="flex flex-col min-h-screen">
            {/* Sticky Glassmorphic Public Navbar */}
            <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between gap-4">
                {/* Brand Logo */}
                <button
                  onClick={() => { setPublicPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="flex items-center gap-3 text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E1B4B] via-indigo-700 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-heading font-extrabold text-lg tracking-tight text-slate-900 dark:text-white block leading-none">
                      AURELIA <span className="text-indigo-600 dark:text-indigo-400">UNIVERSITY</span>
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tracking-wide">
                      Excellence in Science, Technology & Liberal Arts
                    </span>
                  </div>
                </button>

                {/* Desktop Nav Links */}
                <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'about', label: 'About Us' },
                    { id: 'academics', label: 'Academics & Admissions' },
                    { id: 'campus', label: 'Campus Life & Contact' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setPublicPage(item.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        publicPage === item.id
                          ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>

                {/* Right Controls: Theme Toggle + Portal Login */}
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    aria-label="Toggle color theme"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-800 transition"
                  >
                    {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setLoginModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E1B4B] hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition transform hover:-translate-y-0.5"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Portal Login</span>
                  </button>

                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Mobile Public Nav Drawer */}
              {mobileMenuOpen && (
                <div className="lg:hidden px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 space-y-1 animate-fadeIn">
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'about', label: 'About Us' },
                    { id: 'academics', label: 'Academics & Admissions' },
                    { id: 'campus', label: 'Campus Life & Contact' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setPublicPage(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
                        publicPage === item.id
                          ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </header>

            {/* Public Page Router */}
            <main className="flex-1">
              {publicPage === 'home' && (
                <PublicHomePage
                  notices={notices}
                  courses={courses}
                  onNavigate={(page) => { setPublicPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  onOpenNotice={(n) => setSelectedNotice(n)}
                  onOpenLogin={() => setLoginModalOpen(true)}
                />
              )}
              {publicPage === 'about' && (
                <PublicAboutPage
                  onNavigate={(page) => { setPublicPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                />
              )}
              {publicPage === 'academics' && (
                <PublicAcademicsPage
                  courses={courses}
                  onOpenSyllabus={(c) => setSelectedCourseSyllabus(c)}
                  onSubmitInquiry={(inq) => {
                    setAdmissionInquiries((prev) => [inq, ...prev]);
                    triggerToast('Admission inquiry submitted! Our counseling desk will reach out within 24 hours.');
                  }}
                />
              )}
              {publicPage === 'campus' && (
                <PublicCampusContactPage
                  onSendContact={() => triggerToast('Thank you! Your message has been routed to the Campus Helpdesk.')}
                />
              )}
            </main>

            {/* Public Footer */}
            <footer className="bg-[#1E1B4B] dark:bg-slate-950 text-slate-300 border-t border-indigo-950 dark:border-slate-800 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <div className="flex items-center gap-2.5 text-white mb-4">
                    <GraduationCap className="w-7 h-7 text-indigo-400" />
                    <span className="font-heading font-extrabold text-xl">AURELIA UNIVERSITY</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Empowering next-generation innovators, researchers, and ethical leaders through interdisciplinary excellence and industry-integrated learning.
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-900/70 border border-indigo-700/50 text-xs font-semibold text-indigo-200">NAAC A++</span>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-900/50 border border-emerald-700/50 text-xs font-semibold text-emerald-200">NBA Accredited</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Quick Navigation</h4>
                  <ul className="space-y-2.5 text-sm">
                    <li><button onClick={() => setPublicPage('home')} className="hover:text-white transition">Home & Campus Ticker</button></li>
                    <li><button onClick={() => setPublicPage('about')} className="hover:text-white transition">Leadership & Accreditation</button></li>
                    <li><button onClick={() => setPublicPage('academics')} className="hover:text-white transition">2026–27 Course Catalog</button></li>
                    <li><button onClick={() => setPublicPage('campus')} className="hover:text-white transition">Campus Life & Contact</button></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Digital Portals</h4>
                  <ul className="space-y-2.5 text-sm">
                    <li><button onClick={() => enterPortalAs('admin')} className="hover:text-indigo-300 transition">Admin ERP Console →</button></li>
                    <li><button onClick={() => enterPortalAs('faculty')} className="hover:text-indigo-300 transition">Faculty Academic Portal →</button></li>
                    <li><button onClick={() => enterPortalAs('student')} className="hover:text-indigo-300 transition">Student Self-Service →</button></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Campus Address</h4>
                  <p className="text-sm text-slate-400 flex items-start gap-2.5 mb-2.5">
                    <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                    <span>Aurelia Knowledge Park, Hiranandani Gardens, Powai, Mumbai 400076</span>
                  </p>
                  <p className="text-sm text-slate-400 flex items-center gap-2.5 mb-2">
                    <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>+91 (22) 2576-8900</span>
                  </p>
                  <p className="text-sm text-slate-400 flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>admissions@aurelia.edu</span>
                  </p>
                </div>
              </div>
              <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
                © 2026 Aurelia University. All Rights Reserved.
              </div>
            </footer>
          </div>
        ) : (
          /* ==================================================================
             VIEW 2: ROLE-BASED MANAGEMENT DASHBOARD (ADMIN / FACULTY / STUDENT)
             ================================================================== */
          <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
              <div
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
              />
            )}

            {/* Collapsible Responsive Sidebar */}
            <aside
              className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-[#1E1B4B] dark:bg-slate-950 text-white flex flex-col border-r border-indigo-950 dark:border-slate-800 transition-transform duration-300 ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
              }`}
            >
              {/* Sidebar Header */}
              <div className="p-5 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center shadow-md">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-base tracking-tight">AURELIA ERP</div>
                    <div className="text-[11px] text-indigo-300">Academic Cloud v4.2</div>
                  </div>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Instant Demo Role Switcher Box */}
              <div className="p-4 mx-3 mt-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-indigo-300 mb-2 flex items-center justify-between">
                  <span>Active Portal Role</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="grid grid-cols-3 gap-1 bg-slate-950/50 p-1 rounded-lg">
                  {(['admin', 'faculty', 'student']).map((r) => (
                    <button
                      key={r}
                      onClick={() => enterPortalAs(r)}
                      className={`py-1.5 rounded-md text-xs font-semibold capitalize transition ${
                        currentRole === r
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Role-Specific Navigation Menu */}
              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {currentRole === 'admin' && (
                  <>
                    <SidebarButton active={dashboardTab === 'overview'} onClick={() => { setDashboardTab('overview'); setSidebarOpen(false); }} icon={BarChart3} label="Analytics Overview" />
                    <SidebarButton active={dashboardTab === 'people'} onClick={() => { setDashboardTab('people'); setSidebarOpen(false); }} icon={Users} label="Students & Faculty" />
                    <SidebarButton active={dashboardTab === 'timetable'} onClick={() => { setDashboardTab('timetable'); setSidebarOpen(false); }} icon={Calendar} label="Courses & Timetable" />
                    <SidebarButton active={dashboardTab === 'fees'} onClick={() => { setDashboardTab('fees'); setSidebarOpen(false); }} icon={CreditCard} label="Fee & Finance Tracker" />
                  </>
                )}

                {currentRole === 'faculty' && (
                  <>
                    <SidebarButton active={dashboardTab === 'classes'} onClick={() => { setDashboardTab('classes'); setSidebarOpen(false); }} icon={Calendar} label="My Classes & Schedule" />
                    <SidebarButton active={dashboardTab === 'attendance'} onClick={() => { setDashboardTab('attendance'); setSidebarOpen(false); }} icon={UserCheck} label="Smart Attendance" />
                    <SidebarButton active={dashboardTab === 'gradebook'} onClick={() => { setDashboardTab('gradebook'); setSidebarOpen(false); }} icon={BookOpen} label="Gradebook & Materials" />
                  </>
                )}

                {currentRole === 'student' && (
                  <>
                    <SidebarButton active={dashboardTab === 'personal'} onClick={() => { setDashboardTab('personal'); setSidebarOpen(false); }} icon={TrendingUp} label="Personal Dashboard" />
                    <SidebarButton active={dashboardTab === 'academics'} onClick={() => { setDashboardTab('academics'); setSidebarOpen(false); }} icon={BookMarked} label="Academics & Results" />
                    <SidebarButton active={dashboardTab === 'feenotices'} onClick={() => { setDashboardTab('feenotices'); setSidebarOpen(false); }} icon={Bell} label="Fees & Notice Board" />
                  </>
                )}
              </nav>

              {/* Persona Profile & Return to Public Site */}
              <div className="p-4 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm">
                    {activePersona.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{activePersona.name}</div>
                    <div className="text-xs text-indigo-300 truncate">{activePersona.subtitle}</div>
                  </div>
                </div>
                <button
                  onClick={() => setViewMode('public')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Back to Public Website</span>
                </button>
              </div>
            </aside>

            {/* Main Dashboard Content Shell */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Top Dashboard Bar */}
              <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                  <div>
                    <h1 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white capitalize">
                      {currentRole} Portal
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                      Academic Session 2026–27 • {activePersona.badge}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                    title="Toggle Theme"
                  >
                    {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setSelectedNotice(notices[0])}
                    className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                    title="Latest Campus Circulars"
                  >
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
                  </button>
                </div>
              </header>

              {/* Dynamic Dashboard Workspace */}
              <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
                {currentRole === 'admin' && (
                  <AdminPortalWorkspace
                    tab={dashboardTab}
                    students={students}
                    setStudents={setStudents}
                    faculty={faculty}
                    setFaculty={setFaculty}
                    timetable={timetable}
                    setTimetable={setTimetable}
                    fees={fees}
                    setFees={setFees}
                    notices={notices}
                    setNotices={setNotices}
                    admissionInquiries={admissionInquiries}
                    onViewReceipt={(r) => setSelectedReceipt(r)}
                    onViewProfile={(p) => setProfileModalData(p)}
                    triggerToast={triggerToast}
                  />
                )}

                {currentRole === 'faculty' && (
                  <FacultyPortalWorkspace
                    tab={dashboardTab}
                    setTab={setDashboardTab}
                    students={students}
                    setStudents={setStudents}
                    timetable={timetable}
                    grades={grades}
                    setGrades={setGrades}
                    materials={materials}
                    setMaterials={setMaterials}
                    triggerToast={triggerToast}
                  />
                )}

                {currentRole === 'student' && (
                  <StudentPortalWorkspace
                    tab={dashboardTab}
                    student={students[0]}
                    timetable={timetable}
                    grades={grades.filter((g) => g.studentId === 'AU-2026-1042')}
                    materials={materials}
                    fees={fees.filter((f) => f.studentId === 'AU-2026-1042')}
                    setFees={setFees}
                    notices={notices}
                    onOpenNotice={(n) => setSelectedNotice(n)}
                    onViewReceipt={(r) => setSelectedReceipt(r)}
                    triggerToast={triggerToast}
                  />
                )}
              </main>
            </div>
          </div>
        )}

        {/* ==================================================================
            GLOBAL MODALS (Login Switcher, Notice Detail, Syllabus, Receipt, Profile)
           ================================================================== */}

        {/* 1. Portal Login & Instant Demo Role Switcher Modal */}
        <Modal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          title="Aurelia University Unified Campus Portal"
          subtitle="Sign in with your institutional ID or launch an instant role preview"
        >
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/60">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>One-Click Instant Role Access (Demo Mode)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  onClick={() => enterPortalAs('admin')}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-left transition group shadow-xs"
                >
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Admin ERP</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Dean / Registrar</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 group-hover:text-indigo-600">
                    Launch <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                <button
                  onClick={() => enterPortalAs('faculty')}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-left transition group shadow-xs"
                >
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Faculty Desk</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Dr. Priya Nair</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 group-hover:text-emerald-600">
                    Launch <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                <button
                  onClick={() => enterPortalAs('student')}
                  className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-amber-500 text-left transition group shadow-xs"
                >
                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400">Student Hub</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Aarav Sharma</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 group-hover:text-amber-600">
                    Launch <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                enterPortalAs('student');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  Institutional Email / Roll Number
                </label>
                <input
                  type="text"
                  defaultValue="aarav.sharma@aurelia.edu"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  defaultValue="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1E1B4B] hover:bg-indigo-700 dark:bg-indigo-600 text-white font-semibold text-sm shadow-lg transition"
              >
                Sign In with SSO
              </button>
            </form>
          </div>
        </Modal>

        {/* 2. Notice Detail Modal */}
        <Modal
          isOpen={!!selectedNotice}
          onClose={() => setSelectedNotice(null)}
          title={selectedNotice?.title || ''}
          subtitle={selectedNotice ? `${selectedNotice.category} • Published ${selectedNotice.date} by ${selectedNotice.author}` : ''}
        >
          {selectedNotice && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <StatusBadge status={selectedNotice.category} />
                <StatusBadge status={selectedNotice.priority} />
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200/70 dark:border-slate-700">
                {selectedNotice.content}
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition"
                >
                  Close Circular
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* 3. Course Syllabus Preview Modal */}
        <Modal
          isOpen={!!selectedCourseSyllabus}
          onClose={() => setSelectedCourseSyllabus(null)}
          title={selectedCourseSyllabus?.title || ''}
          subtitle={selectedCourseSyllabus ? `${selectedCourseSyllabus.code} • ${selectedCourseSyllabus.duration} • Annual Fee: ${selectedCourseSyllabus.feesPerYear}` : ''}
        >
          {selectedCourseSyllabus && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 text-xs text-slate-700 dark:text-slate-300">
                <strong>Eligibility Criteria:</strong> {selectedCourseSyllabus.eligibility}
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Curriculum Structure</h4>
                <div className="space-y-2">
                  {selectedCourseSyllabus.syllabus.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => {
                    triggerToast(`Downloading Aurelia_${selectedCourseSyllabus.code}_Syllabus_2026.pdf...`);
                    setSelectedCourseSyllabus(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Brochure PDF</span>
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* 4. Printable / Viewable Fee Receipt Modal */}
        <Modal
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          title="Official Fee Payment Receipt"
          subtitle={`Receipt #${selectedReceipt?.id}`}
        >
          {selectedReceipt && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                  <div>
                    <div className="font-heading font-extrabold text-base text-indigo-700 dark:text-indigo-400">AURELIA UNIVERSITY</div>
                    <div className="text-xs text-slate-500">Powai Campus, Mumbai • GSTIN: 27AABCA1234F1Z5</div>
                  </div>
                  <StatusBadge status={selectedReceipt.status} />
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div><span className="text-slate-500 block">Student Name</span><strong>{selectedReceipt.studentName}</strong></div>
                  <div><span className="text-slate-500 block">Roll Number</span><strong>{selectedReceipt.rollNo}</strong></div>
                  <div><span className="text-slate-500 block">Program</span><strong>{selectedReceipt.program}</strong></div>
                  <div><span className="text-slate-500 block">Fee Term</span><strong>{selectedReceipt.term}</strong></div>
                  <div><span className="text-slate-500 block">Payment Date</span><strong>{selectedReceipt.paidDate}</strong></div>
                  <div><span className="text-slate-500 block">Mode</span><strong>{selectedReceipt.method}</strong></div>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-sm font-semibold">Total Amount</span>
                  <span className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">
                    ₹{selectedReceipt.amount.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => triggerToast('Receipt sent to printer & saved as PDF.')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* 5. Student / Faculty Profile Drawer Modal */}
        <Modal
          isOpen={!!profileModalData}
          onClose={() => setProfileModalData(null)}
          title={profileModalData?.name || 'Profile Details'}
          subtitle={profileModalData?.department || ''}
        >
          {profileModalData && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700">
                <div><span className="text-xs text-slate-500 block">ID Code</span><strong>{profileModalData.id}</strong></div>
                <div><span className="text-xs text-slate-500 block">Status</span><StatusBadge status={profileModalData.status} /></div>
                <div><span className="text-xs text-slate-500 block">Email</span><strong>{profileModalData.email}</strong></div>
                <div><span className="text-xs text-slate-500 block">Phone</span><strong>{profileModalData.phone}</strong></div>
                {profileModalData.program && (
                  <>
                    <div><span className="text-xs text-slate-500 block">Program</span><strong>{profileModalData.program}</strong></div>
                    <div><span className="text-xs text-slate-500 block">CGPA / Attendance</span><strong>{profileModalData.cgpa} CGPA • {profileModalData.attendance}%</strong></div>
                  </>
                )}
                {profileModalData.designation && (
                  <>
                    <div><span className="text-xs text-slate-500 block">Designation</span><strong>{profileModalData.designation}</strong></div>
                    <div><span className="text-xs text-slate-500 block">Qualification</span><strong>{profileModalData.qualification}</strong></div>
                  </>
                )}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

const SidebarButton = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
      active
        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/40'
        : 'text-indigo-200/80 hover:bg-white/10 hover:text-white'
    }`}
  >
    <Icon className="w-4 h-4 shrink-0" />
    <span>{label}</span>
  </button>
);

// ============================================================================
// PUBLIC PAGES: 1. HOME PAGE
// ============================================================================

function PublicHomePage({ notices, courses, onNavigate, onOpenNotice, onOpenLogin }) {
  const [noticeFilter, setNoticeFilter] = useState('All');

  const filteredNotices = useMemo(() => {
    if (noticeFilter === 'All') return notices;
    return notices.filter((n) => n.category === noticeFilter);
  }, [notices, noticeFilter]);

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/80 via-slate-50 to-white dark:from-indigo-950/40 dark:via-slate-950 dark:to-slate-950" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admissions Open for 2026–27 Academic Session • NAAC A++ Accredited</span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Architecting Minds for the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E1B4B] via-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-purple-400">
                Intelligence Era.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Aurelia University blends rigorous research, AI-native laboratories, and deep industry mentorship to launch global careers.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1E1B4B] hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/20 transition transform hover:-translate-y-0.5"
              >
                <span>Apply Now for 2026</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-xs transition"
              >
                <span>Explore Campus</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Campus Highlight Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-2xl shadow-indigo-950/10 animate-float">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Campus Pulse
                </span>
                <span className="text-xs font-semibold text-slate-500">Powai Smart Campus</span>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1E1B4B] to-indigo-800 text-white mb-4">
                <div className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">Featured Highlight</div>
                <div className="font-heading font-bold text-lg mt-1">NVIDIA DGX H100 Supercompute Lab</div>
                <p className="text-xs text-indigo-100/85 mt-1.5 leading-relaxed">
                  24/7 GPU cluster access for undergraduate & postgraduate AI researchers with dedicated industry mentors.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Highest Package</div>
                  <div className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mt-0.5">₹54.0 LPA</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Global Partners</div>
                  <div className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mt-0.5">65+ Univs</div>
                </div>
              </div>

              <button
                onClick={onOpenLogin}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-between transition"
              >
                <span>Preview Student / Faculty / Admin ERP Demo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Animated Stats Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Total Enrolled Students', end: 4850, suffix: '+', icon: Users, accent: 'text-indigo-600 dark:text-indigo-400' },
            { label: 'Distinguished Faculty', end: 320, suffix: '+', icon: GraduationCap, accent: 'text-emerald-600 dark:text-emerald-400' },
            { label: 'Placement Record', end: 96.4, decimals: 1, suffix: '%', icon: Award, accent: 'text-amber-600 dark:text-amber-400' },
            { label: 'Specialized Programs', end: 48, suffix: '', icon: BookOpen, accent: 'text-purple-600 dark:text-purple-400' }
          ].map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition hover:-translate-y-0.5"
            >
              <stat.icon className={`w-6 h-6 ${stat.accent} mb-3`} />
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Programs Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Academic Schools</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
              Flagship Schools & Departments
            </h2>
          </div>
          <button
            onClick={() => onNavigate('academics')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <span>Explore Full Course Catalog ({courses.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento Card 1 - Large */}
          <div
            onClick={() => onNavigate('academics')}
            className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-indigo-900 to-indigo-800 text-white cursor-pointer group hover:shadow-xl transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
              <Cpu className="w-6 h-6 text-indigo-300" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">School of Computing</div>
            <h3 className="font-heading font-bold text-2xl mt-1">Computer Science, AI & Quantum Systems</h3>
            <p className="text-sm text-indigo-100/80 mt-2 max-w-lg leading-relaxed">
              Industry-co-created B.Tech and M.Tech programs in Artificial Intelligence, Distributed Cloud Computing, and Cybersecurity.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-indigo-200">
              <span>12 Programs</span>
              <span>•</span>
              <span>98.2% Placement</span>
              <span className="ml-auto inline-flex items-center gap-1 text-white group-hover:translate-x-1 transition">
                View Courses <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Bento Card 2 */}
          <div
            onClick={() => onNavigate('academics')}
            className="md:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 cursor-pointer group hover:border-indigo-400 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center mb-5">
              <Briefcase className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">School of Management</div>
            <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mt-1">Business, FinTech & Product Leadership</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              MBA & BBA programs combining quantitative analytics, venture incubation, and global immersion modules.
            </p>
            <div className="mt-6 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              Explore Programs <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Bento Card 3 */}
          <div
            onClick={() => onNavigate('academics')}
            className="md:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 cursor-pointer group hover:border-indigo-400 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center mb-5">
              <Laptop className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Core Engineering</div>
            <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mt-1">Robotics, EV Mobility & Mechatronics</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Hands-on prototyping in autonomous drones, industrial automation, and clean energy systems.
            </p>
            <div className="mt-6 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              Explore Programs <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Bento Card 4 */}
          <div
            onClick={() => onNavigate('academics')}
            className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 cursor-pointer group hover:border-indigo-400 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center mb-5">
              <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">Liberal Arts & Design</div>
            <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mt-1">Human-Centered Interaction Design & Digital Media</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl leading-relaxed">
              Studio-based B.Des curriculum blending cognitive psychology, spatial AR/VR interfaces, and visual storytelling.
            </p>
            <div className="mt-6 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              View Design Studio Tracks <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Notice Board & Events Ticker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Live Campus Feed</span>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white mt-0.5">
                Notice Board, Circulars & Events
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['All', 'Exams', 'Events', 'Circulars', 'Placements'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setNoticeFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                    noticeFilter === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => onOpenNotice(notice)}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 px-3 rounded-xl cursor-pointer transition group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <StatusBadge status={notice.category} />
                    <span className="text-xs text-slate-500 dark:text-slate-400">{notice.date}</span>
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    {notice.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                  Read Circular <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PUBLIC PAGES: 2. ABOUT US PAGE
// ============================================================================

function PublicAboutPage({ onNavigate }) {
  const [facilityTab, setFacilityTab] = useState('All');

  const facilities = [
    { name: 'NVIDIA AI & Supercomputing Lab', category: 'Labs', desc: 'Equipped with 16x H100 GPUs, robotics simulation rigs, and 24/7 research access.', capacity: '120 Workstations' },
    { name: 'Dr. A.P.J. Abdul Kalam Digital Library', category: 'Library', desc: 'Over 1.4 Lakh print volumes, IEEE/ACM digital journals, and silent acoustic study pods.', capacity: '650 Seats' },
    { name: 'Aurelia Olympic Sports & Aquatic Arena', category: 'Sports', desc: 'Indoor badminton courts, FIFA-standard turf, heated swimming pool, and fitness center.', capacity: '12 Acres' },
    { name: 'Aurelia Venture & Startup Incubator', category: 'Innovation', desc: 'Seed funding up to ₹25 Lakhs, prototyping makerspace, and angel investor mentorship.', capacity: '45 Startups' }
  ];

  const visibleFacilities = facilityTab === 'All' ? facilities : facilities.filter((f) => f.category === facilityTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 animate-fadeIn">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">About Aurelia University</span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-2">
          Three Decades of Academic Excellence & Research Impact
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
          Established in 1996 in Mumbai, Aurelia University has evolved into an autonomous multidisciplinary university recognized globally for engineering, management, and design innovation.
        </p>
      </div>

      {/* Vision & Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Our Vision</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            To be a globally benchmarked sanctuary of learning that nurtures ethical technologists, visionary entrepreneurs, and compassionate leaders capable of solving humanity’s grand challenges.
          </p>
        </div>

        <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Our Mission</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Deliver project-based, industry-co-designed curricula; foster high-impact translational research; and ensure inclusive access to world-class laboratories and global exchange opportunities.
          </p>
        </div>
      </div>

      {/* Principal / Vice-Chancellor Message + Accreditations */}
      <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-slate-900 to-[#1E1B4B] text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">From the Vice-Chancellor’s Desk</span>
          <blockquote className="font-heading font-bold text-xl sm:text-2xl leading-snug">
            “At Aurelia University, we don’t merely prepare students for their first job—we equip them to invent industries that don’t yet exist.”
          </blockquote>
          <p className="text-sm text-indigo-100/80 leading-relaxed">
            Our faculty and students collaborate daily with R&D labs across Bengaluru, Mumbai, Munich, and Silicon Valley. Every student graduates with live capstone deployments, research publications, or venture prototypes.
          </p>
          <div className="pt-2">
            <div className="font-bold text-base">Prof. (Dr.) Raghavendra Kulkarni</div>
            <div className="text-xs text-indigo-300">Vice-Chancellor, Aurelia University • Fellow, Indian National Academy of Engineering</div>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-3">
          {[
            { badge: 'NAAC A++', sub: 'CGPA 3.78 / 4.00' },
            { badge: 'NBA Tier-1', sub: 'Washington Accord' },
            { badge: 'NIRF Top 35', sub: 'Engineering Innovation' },
            { badge: 'ISO 9001:2015', sub: 'Quality Certified' }
          ].map((acc, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <Award className="w-5 h-5 text-amber-400 mb-2" />
              <div className="font-heading font-bold text-sm">{acc.badge}</div>
              <div className="text-[11px] text-indigo-200 mt-0.5">{acc.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Campus Facilities Gallery */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">World-Class Campus Infrastructure</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Filter by facility category to explore our 65-acre smart green campus</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Labs', 'Library', 'Sports', 'Innovation'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFacilityTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                  facilityTab === tab
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleFacilities.map((fac, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <StatusBadge status={fac.category} />
                  <span className="text-xs font-semibold text-slate-500">{fac.capacity}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">{fac.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{fac.desc}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">● Open for Student Access</span>
                <button
                  onClick={() => onNavigate('academics')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Apply to Program →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PUBLIC PAGES: 3. ACADEMICS & ADMISSIONS PAGE
// ============================================================================

function PublicAcademicsPage({ courses, onOpenSyllabus, onSubmitInquiry }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');

  // Admission Form State
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    course: courses[0]?.title || '',
    score: ''
  });

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchesLevel = levelFilter === 'All' || c.level === levelFilter;
      const matchesSearch =
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.department.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLevel && matchesSearch;
    });
  }, [courses, levelFilter, searchQuery]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    onSubmitInquiry({
      id: `INQ-${Math.floor(100 + Math.random() * 900)}`,
      name: formState.name,
      email: formState.email,
      phone: formState.phone || '+91 98000 00000',
      course: formState.course,
      date: 'Just now'
    });
    setFormState({ name: '', email: '', phone: '', course: courses[0]?.title || '', score: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 animate-fadeIn">
      {/* Searchable & Filterable Course Catalog */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">2026–27 Programs</span>
            <h1 className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white mt-1">
              Academic Programs & Course Catalog
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course, code, dept..."
                className="pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex gap-1 bg-slate-200/70 dark:bg-slate-900 p-1 rounded-xl">
              {['All', 'UG', 'PG', 'Diploma'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                    levelFilter === lvl
                      ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.code}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <StatusBadge status={course.level} />
                  <span className="text-xs font-mono font-bold text-slate-500">{course.code}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white leading-snug">
                  {course.title}
                </h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">{course.department}</p>

                <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl">
                  <div className="flex justify-between"><span>Duration:</span><strong>{course.duration}</strong></div>
                  <div className="flex justify-between"><span>Annual Tuition:</span><strong>{course.feesPerYear}</strong></div>
                  <div className="flex justify-between"><span>Intake Capacity:</span><strong>{course.seats} Seats</strong></div>
                </div>

                <div className="mt-4 space-y-1.5">
                  {course.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => onOpenSyllabus(course)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition"
                >
                  Syllabus PDF
                </button>
                <a
                  href="#admission-form"
                  onClick={() => setFormState((prev) => ({ ...prev, course: course.title }))}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold text-center transition"
                >
                  Apply Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Online Admission Inquiry Form */}
      <div id="admission-form" className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            Phase 1 Applications Open
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Online Admission Inquiry & Counseling
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Submit your academic details to receive the 2026 admission prospectus, scholarship eligibility evaluation (up to 100% merit waiver), and a 1-on-1 faculty counseling call.
          </p>
          <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 text-xs text-indigo-900 dark:text-indigo-200">
            <strong>Live ERP Sync:</strong> Submitting this form immediately logs your inquiry inside the Admin Portal dashboard!
          </div>
        </div>

        <form onSubmit={handleInquirySubmit} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Applicant Full Name *</label>
            <input
              type="text"
              required
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="e.g., Tanvi Deshpande"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Email Address *</label>
            <input
              type="email"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="tanvi@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Mobile Number</label>
            <input
              type="tel"
              value={formState.phone}
              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
              placeholder="+91 98200 00000"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Preferred Program</label>
            <select
              value={formState.course}
              onChange={(e) => setFormState({ ...formState, course: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {courses.map((c) => (
                <option key={c.code} value={c.title}>{c.title}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#1E1B4B] hover:bg-indigo-700 dark:bg-indigo-600 text-white font-semibold text-sm shadow-lg transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Admission Application Inquiry</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// PUBLIC PAGES: 4. CAMPUS LIFE & CONTACT PAGE
// ============================================================================

function PublicCampusContactPage({ onSendContact }) {
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', dept: 'Admissions Office', message: '' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 animate-fadeIn">
      {/* Campus Life Highlights */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Vibrant Student Ecosystem</span>
        <h1 className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white mt-1 mb-6">
          Campus Life, Clubs & Residential Hostels
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: '42+ Student Clubs & Chapters', tag: 'IEEE, ACM, Robotics, Music & Dramatics', desc: 'Student-led technical societies, formula racing team, debate union, and annual cultural fest “AURA”.' },
            { title: 'Smart AC Residential Hostels', tag: 'Separate Boys & Girls Towers', desc: 'High-speed Wi-Fi 6, biometric security, hygienic multi-cuisine dining commons, and resident faculty wardens.' },
            { title: '24/7 Wellness & Career Center', tag: 'Holistic Support', desc: 'On-campus health clinic, psychological counseling, and dedicated mock-interview preparation studios.' }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{item.tag}</span>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mt-1">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Directory + Interactive Map Placeholder + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Department Directory</h2>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="font-bold">Admissions & Outreach Desk</div>
                <div className="text-xs text-slate-500 mt-0.5">admissions@aurelia.edu • +91 (22) 2576-8901</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="font-bold">Controller of Examinations</div>
                <div className="text-xs text-slate-500 mt-0.5">exams@aurelia.edu • +91 (22) 2576-8914</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="font-bold">Corporate Relations & Placements</div>
                <div className="text-xs text-slate-500 mt-0.5">placements@aurelia.edu • +91 (22) 2576-8920</div>
              </div>
            </div>
          </div>

          {/* Styled Campus Map Visualization */}
          <div className="relative h-56 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 via-[#1E1B4B] to-slate-900 border border-indigo-800/60 p-6 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-xs">19.1334° N, 72.9133° E</span>
              <MapPin className="w-5 h-5 text-rose-400 animate-bounce" />
            </div>
            <div>
              <div className="font-heading font-bold text-lg">Aurelia University Main Campus</div>
              <p className="text-xs text-indigo-200 mt-0.5">Hiranandani Gardens, Powai, Mumbai 400076 • 15 mins from JVLR Metro</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <h2 className="font-heading font-bold text-2xl text-slate-900 dark:text-white mb-2">Send Us a Direct Message</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Have questions regarding campus tours, transcripts, or research collaborations?</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setContactMsg({ name: '', email: '', dept: 'Admissions Office', message: '' });
              onSendContact();
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={contactMsg.name}
                onChange={(e) => setContactMsg({ ...contactMsg, name: e.target.value })}
                placeholder="Your Full Name"
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
              <input
                type="email"
                required
                value={contactMsg.email}
                onChange={(e) => setContactMsg({ ...contactMsg, email: e.target.value })}
                placeholder="Your Email Address"
                className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>
            <select
              value={contactMsg.dept}
              onChange={(e) => setContactMsg({ ...contactMsg, dept: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            >
              <option>Admissions Office</option>
              <option>Registrar & Academic Verification</option>
              <option>Hostel & Transport Desk</option>
              <option>Industry Partnership Cell</option>
            </select>
            <textarea
              rows={4}
              required
              value={contactMsg.message}
              onChange={(e) => setContactMsg({ ...contactMsg, message: e.target.value })}
              placeholder="Write your query here..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// DASHBOARD PORTAL 1: ADMIN PORTAL WORKSPACE
// ============================================================================

function AdminPortalWorkspace({
  tab,
  students,
  setStudents,
  faculty,
  setFaculty,
  timetable,
  setTimetable,
  fees,
  setFees,
  notices,
  setNotices,
  admissionInquiries,
  onViewReceipt,
  onViewProfile,
  triggerToast
}) {
  // Quick Notice Form State
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState('Circulars');
  const [noticeBody, setNoticeBody] = useState('');

  // People Management State
  const [peopleSubTab, setPeopleSubTab] = useState('students');
  const [peopleSearch, setPeopleSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [addPersonModalOpen, setAddPersonModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);
  const [newPersonForm, setNewPersonForm] = useState({
    name: '',
    email: '',
    phone: '+91 98201 99887',
    department: 'Computer Science & AI',
    programOrRole: 'B.Tech CSE (AI & ML)',
    rollOrQual: '26CSE109'
  });

  // Timetable Builder Form State
  const [ttForm, setTtForm] = useState({
    day: 'Monday',
    time: '15:00 - 16:00',
    subject: '',
    code: 'CS-612',
    faculty: faculty[0]?.name || 'Dr. Priya Nair',
    room: 'Room 408',
    dept: 'Computer Science & AI'
  });

  // Fee Tracker Filter
  const [feeStatusFilter, setFeeStatusFilter] = useState('All');

  // Computed Financial Metrics
  const feeStats = useMemo(() => {
    const paid = fees.filter((f) => f.status === 'Paid').reduce((acc, f) => acc + f.amount, 0);
    const pending = fees.filter((f) => f.status === 'Pending').reduce((acc, f) => acc + f.amount, 0);
    const overdue = fees.filter((f) => f.status === 'Overdue').reduce((acc, f) => acc + f.amount, 0);
    const total = paid + pending + overdue || 1;
    return { paid, pending, overdue, total, paidPct: Math.round((paid / total) * 100) };
  }, [fees]);

  // --------------------------------------------------------------------------
  // TAB 1: ADMIN OVERVIEW & ANALYTICS
  // --------------------------------------------------------------------------
  if (tab === 'overview') {
    const enrollmentData = [
      { year: '2022', count: 3620, height: '62%' },
      { year: '2023', count: 3980, height: '72%' },
      { year: '2024', count: 4310, height: '81%' },
      { year: '2025', count: 4620, height: '90%' },
      { year: '2026', count: 4850, height: '100%' }
    ];

    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Total Active Students</span>
              <Users className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="font-heading font-extrabold text-2xl mt-2">{students.length + 4844}</div>
            <div className="text-xs text-emerald-600 font-semibold mt-1">+8.4% vs last academic year</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Faculty Strength</span>
              <GraduationCap className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-heading font-extrabold text-2xl mt-2">{faculty.length + 315}</div>
            <div className="text-xs text-slate-500 mt-1">1:15 Faculty-Student Ratio</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Term Fee Collected</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="font-heading font-extrabold text-2xl mt-2">₹{(feeStats.paid / 100000).toFixed(2)} L</div>
            <div className="text-xs text-emerald-600 font-semibold mt-1">{feeStats.paidPct}% collection efficiency</div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">New Admission Inquiries</span>
              <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
            <div className="font-heading font-extrabold text-2xl mt-2">{admissionInquiries.length + 142}</div>
            <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
              Latest: {admissionInquiries[0]?.name}
            </div>
          </div>
        </div>

        {/* Interactive Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Enrollment Growth Bar Chart */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-heading font-bold text-base">5-Year Student Enrollment Trend</h3>
                <p className="text-xs text-slate-500">Total admitted headcount across UG, PG & Doctoral schools</p>
              </div>
              <StatusBadge status="Active Growth" />
            </div>

            <div className="h-52 flex items-end justify-between gap-4 pt-6 px-2 border-b border-slate-200 dark:border-slate-800">
              {enrollmentData.map((bar) => (
                <div key={bar.year} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 opacity-85 group-hover:text-indigo-600 transition">
                    {bar.count}
                  </span>
                  <div
                    style={{ height: bar.height }}
                    className="w-full max-w-[54px] rounded-t-xl bg-gradient-to-t from-[#1E1B4B] to-indigo-500 group-hover:from-indigo-600 group-hover:to-purple-500 transition-all duration-500 shadow-sm"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between px-2 pt-2.5 text-xs font-semibold text-slate-500">
              {enrollmentData.map((b) => (
                <span key={b.year} className="flex-1 text-center">{b.year}</span>
              ))}
            </div>
          </div>

          {/* Fee Collection Donut Breakdown */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="font-heading font-bold text-base">Fee Collection Status</h3>
              <p className="text-xs text-slate-500">Current semester ledger breakdown</p>
            </div>

            <div className="flex items-center justify-center my-4">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="3.6" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3.6"
                    strokeDasharray={`${feeStats.paidPct}, 100`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-heading font-extrabold text-2xl">{feeStats.paidPct}%</span>
                  <span className="text-[11px] text-slate-500">Collected</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />Paid Invoices</span>
                <strong>₹{feeStats.paid.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" />Pending Dues</span>
                <strong>₹{feeStats.pending.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" />Overdue</span>
                <strong>₹{feeStats.overdue.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Quick Publish Notice + Recent Admission Inquiries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!noticeTitle.trim() || !noticeBody.trim()) return;
              const newN = {
                id: `NOT-${Date.now()}`,
                title: noticeTitle,
                category: noticeCategory,
                date: 'Dec 14, 2026',
                author: 'Office of the Dean (Admin)',
                priority: 'High',
                content: noticeBody
              };
              setNotices([newN, ...notices]);
              setNoticeTitle('');
              setNoticeBody('');
              triggerToast('Notice published! Now live on Public Site & Student Portal.');
            }}
            className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base">Broadcast Campus Notice / Circular</h3>
              <Bell className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                placeholder="Circular headline..."
                className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
              <select
                value={noticeCategory}
                onChange={(e) => setNoticeCategory(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              >
                <option>Circulars</option>
                <option>Exams</option>
                <option>Events</option>
                <option>Placements</option>
              </select>
            </div>
            <textarea
              rows={2}
              required
              value={noticeBody}
              onChange={(e) => setNoticeBody(e.target.value)}
              placeholder="Write official notice details..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
            >
              Publish Circular Immediately
            </button>
          </form>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <h3 className="font-heading font-bold text-base mb-4">Live Admission Inquiries ({admissionInquiries.length})</h3>
            <div className="space-y-2.5 max-h-52 overflow-y-auto">
              {admissionInquiries.map((inq) => (
                <div key={inq.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{inq.name} <span className="text-slate-400 font-normal">({inq.email})</span></div>
                    <div className="text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">{inq.course}</div>
                  </div>
                  <span className="text-slate-400 shrink-0">{inq.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 2: STUDENT & FACULTY MANAGEMENT
  // --------------------------------------------------------------------------
  if (tab === 'people') {
    const filteredList = (peopleSubTab === 'students' ? students : faculty).filter((item) => {
      const matchesDept = deptFilter === 'All' || item.department === deptFilter;
      const matchesQuery =
        item.name.toLowerCase().includes(peopleSearch.toLowerCase()) ||
        item.id.toLowerCase().includes(peopleSearch.toLowerCase()) ||
        item.email.toLowerCase().includes(peopleSearch.toLowerCase());
      return matchesDept && matchesQuery;
    });

    const handleSavePerson = (e) => {
      e.preventDefault();
      if (editingPerson) {
        if (peopleSubTab === 'students') {
          setStudents(students.map((s) => (s.id === editingPerson.id ? { ...s, name: newPersonForm.name, email: newPersonForm.email, department: newPersonForm.department, program: newPersonForm.programOrRole } : s)));
        } else {
          setFaculty(faculty.map((f) => (f.id === editingPerson.id ? { ...f, name: newPersonForm.name, email: newPersonForm.email, department: newPersonForm.department, designation: newPersonForm.programOrRole } : f)));
        }
        triggerToast('Record updated successfully.');
        setEditingPerson(null);
      } else {
        if (peopleSubTab === 'students') {
          const created = {
            id: `AU-2026-${1042 + students.length}`,
            name: newPersonForm.name,
            email: newPersonForm.email,
            phone: newPersonForm.phone,
            department: newPersonForm.department,
            program: newPersonForm.programOrRole,
            semester: 'Sem 1',
            rollNo: newPersonForm.rollOrQual,
            attendance: 100,
            cgpa: 9.0,
            status: 'Active'
          };
          setStudents([created, ...students]);
        } else {
          const created = {
            id: `AU-FAC-${101 + faculty.length}`,
            name: newPersonForm.name,
            email: newPersonForm.email,
            phone: newPersonForm.phone,
            department: newPersonForm.department,
            designation: newPersonForm.programOrRole,
            qualification: newPersonForm.rollOrQual,
            experience: '6 Years',
            subjects: ['Special Topics'],
            status: 'Active'
          };
          setFaculty([created, ...faculty]);
        }
        triggerToast(`New ${peopleSubTab === 'students' ? 'student' : 'faculty member'} enrolled!`);
      }
      setAddPersonModalOpen(false);
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex gap-1.5 bg-slate-200/70 dark:bg-slate-900 p-1 rounded-xl w-fit">
            <button
              onClick={() => setPeopleSubTab('students')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                peopleSubTab === 'students' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Students Directory ({students.length})
            </button>
            <button
              onClick={() => setPeopleSubTab('faculty')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                peopleSubTab === 'faculty' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Faculty Directory ({faculty.length})
            </button>
          </div>

          <button
            onClick={() => {
              setEditingPerson(null);
              setNewPersonForm({
                name: '',
                email: '',
                phone: '+91 98201 99887',
                department: 'Computer Science & AI',
                programOrRole: peopleSubTab === 'students' ? 'B.Tech CSE (AI & ML)' : 'Assistant Professor',
                rollOrQual: peopleSubTab === 'students' ? '26CSE109' : 'Ph.D. (IIT Delhi)'
              });
              setAddPersonModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Add New {peopleSubTab === 'students' ? 'Student' : 'Faculty'}</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={peopleSearch}
              onChange={(e) => setPeopleSearch(e.target.value)}
              placeholder="Search by name, ID, or email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
          >
            <option value="All">All Departments</option>
            <option>Computer Science & AI</option>
            <option>Business & Management</option>
            <option>Core Engineering</option>
            <option>Liberal Arts & Design</option>
          </select>
        </div>

        {/* Data Table */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase text-slate-500 bg-slate-50/70 dark:bg-slate-950/50">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Name & Email</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">{peopleSubTab === 'students' ? 'Program / CGPA' : 'Designation'}</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredList.map((person) => (
                <tr key={person.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{person.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{person.name}</div>
                    <div className="text-xs text-slate-500">{person.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium">{person.department}</td>
                  <td className="py-3.5 px-4 text-xs">
                    {peopleSubTab === 'students' ? (
                      <div>
                        <div className="font-semibold">{person.program}</div>
                        <div className="text-slate-500">CGPA: {person.cgpa} • Att: {person.attendance}%</div>
                      </div>
                    ) : (
                      <div>
                        <div className="font-semibold">{person.designation}</div>
                        <div className="text-slate-500">{person.qualification}</div>
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4"><StatusBadge status={person.status} /></td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onViewProfile(person)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 text-slate-700 dark:text-slate-300"
                        title="View Profile"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingPerson(person);
                          setNewPersonForm({
                            name: person.name,
                            email: person.email,
                            phone: person.phone,
                            department: person.department,
                            programOrRole: person.program || person.designation,
                            rollOrQual: person.rollNo || person.qualification
                          });
                          setAddPersonModalOpen(true);
                        }}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950 text-slate-700 dark:text-slate-300"
                        title="Edit Record"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add / Edit Modal */}
        <Modal
          isOpen={addPersonModalOpen}
          onClose={() => setAddPersonModalOpen(false)}
          title={editingPerson ? `Edit ${editingPerson.name}` : `Register New ${peopleSubTab === 'students' ? 'Student' : 'Faculty'}`}
        >
          <form onSubmit={handleSavePerson} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={newPersonForm.name}
                onChange={(e) => setNewPersonForm({ ...newPersonForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Institutional Email</label>
              <input
                type="email"
                required
                value={newPersonForm.email}
                onChange={(e) => setNewPersonForm({ ...newPersonForm, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Department</label>
                <select
                  value={newPersonForm.department}
                  onChange={(e) => setNewPersonForm({ ...newPersonForm, department: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                >
                  <option>Computer Science & AI</option>
                  <option>Business & Management</option>
                  <option>Core Engineering</option>
                  <option>Liberal Arts & Design</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{peopleSubTab === 'students' ? 'Program' : 'Designation'}</label>
                <input
                  type="text"
                  required
                  value={newPersonForm.programOrRole}
                  onChange={(e) => setNewPersonForm({ ...newPersonForm, programOrRole: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm">
              {editingPerson ? 'Save Changes' : 'Create Academic Record'}
            </button>
          </form>
        </Modal>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 3: COURSE & TIMETABLE BUILDER
  // --------------------------------------------------------------------------
  if (tab === 'timetable') {
    const handleAddSlot = (e) => {
      e.preventDefault();
      if (!ttForm.subject.trim()) return;
      const newSlot = { id: `TT-${Date.now()}`, ...ttForm };
      setTimetable([...timetable, newSlot]);
      setTtForm({ ...ttForm, subject: '' });
      triggerToast(`Scheduled ${newSlot.subject} on ${newSlot.day} (${newSlot.time})`);
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Schedule Creator Form */}
        <form
          onSubmit={handleAddSlot}
          className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4"
        >
          <h3 className="font-heading font-bold text-base">Assign Subject & Schedule Class Slot</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <select
              value={ttForm.day}
              onChange={(e) => setTtForm({ ...ttForm, day: e.target.value })}
              className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <input
              type="text"
              value={ttForm.time}
              onChange={(e) => setTtForm({ ...ttForm, time: e.target.value })}
              placeholder="14:00 - 15:00"
              className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <input
              type="text"
              required
              value={ttForm.subject}
              onChange={(e) => setTtForm({ ...ttForm, subject: e.target.value })}
              placeholder="Subject Name (e.g., Generative AI)"
              className="lg:col-span-2 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <select
              value={ttForm.faculty}
              onChange={(e) => setTtForm({ ...ttForm, faculty: e.target.value })}
              className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            >
              {faculty.map((f) => (
                <option key={f.id} value={f.name}>{f.name}</option>
              ))}
            </select>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
            >
              + Add Slot
            </button>
          </div>
        </form>

        {/* Weekly Master Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {timetable.map((slot) => (
            <div key={slot.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <StatusBadge status={slot.day} />
                <span className="text-xs font-mono font-bold text-slate-500">{slot.time}</span>
              </div>
              <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">{slot.subject}</h4>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">{slot.faculty}</p>
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs text-slate-500">
                <span>{slot.room}</span>
                <span>{slot.code}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 4: FEE & FINANCE TRACKER
  // --------------------------------------------------------------------------
  const visibleFees = feeStatusFilter === 'All' ? fees : fees.filter((f) => f.status === feeStatusFilter);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-bold text-xl">Fee Ledger & Invoice Management</h2>
          <p className="text-xs text-slate-500">Track student tuition receipts, mark manual payments, and issue digital receipts</p>
        </div>
        <div className="flex gap-1.5">
          {['All', 'Paid', 'Pending', 'Overdue'].map((st) => (
            <button
              key={st}
              onClick={() => setFeeStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                feeStatusFilter === st ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase text-slate-500 bg-slate-50/70 dark:bg-slate-950/50">
              <th className="py-3.5 px-4">Invoice ID</th>
              <th className="py-3.5 px-4">Student</th>
              <th className="py-3.5 px-4">Term</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {visibleFees.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                <td className="py-3.5 px-4 font-mono text-xs font-semibold">{inv.id}</td>
                <td className="py-3.5 px-4">
                  <div className="font-bold">{inv.studentName}</div>
                  <div className="text-xs text-slate-500">{inv.rollNo}</div>
                </td>
                <td className="py-3.5 px-4 text-xs">{inv.term}</td>
                <td className="py-3.5 px-4 font-bold">₹{inv.amount.toLocaleString()}</td>
                <td className="py-3.5 px-4"><StatusBadge status={inv.status} /></td>
                <td className="py-3.5 px-4 text-right space-x-2">
                  {inv.status !== 'Paid' && (
                    <button
                      onClick={() => {
                        setFees(fees.map((f) => (f.id === inv.id ? { ...f, status: 'Paid', paidDate: '2026-12-14', method: 'Admin Verified' } : f)));
                        triggerToast(`Invoice ${inv.id} marked as Paid.`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    >
                      Mark Paid
                    </button>
                  )}
                  <button
                    onClick={() => onViewReceipt(inv)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950 text-xs font-bold"
                  >
                    Receipt
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// DASHBOARD PORTAL 2: FACULTY PORTAL WORKSPACE
// ============================================================================

function FacultyPortalWorkspace({
  tab,
  setTab,
  students,
  setStudents,
  timetable,
  grades,
  setGrades,
  materials,
  setMaterials,
  triggerToast
}) {
  // Smart Attendance State
  const [selectedSubject, setSelectedSubject] = useState('Deep Learning & Neural Nets (CS-601)');
  const [attendanceMap, setAttendanceMap] = useState(() => {
    const map = {};
    students.forEach((s) => { map[s.id] = 'Present'; });
    return map;
  });

  // Upload Study Material State
  const [matTitle, setMatTitle] = useState('');
  const [matType, setMatType] = useState('Lecture Notes (PDF)');

  // --------------------------------------------------------------------------
  // TAB 1: MY CLASSES & DAILY SCHEDULE
  // --------------------------------------------------------------------------
  if (tab === 'classes') {
    const myClasses = timetable.filter((t) => t.faculty === 'Dr. Priya Nair');
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#1E1B4B] to-indigo-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Welcome Back, Dr. Priya Nair</span>
            <h2 className="font-heading font-extrabold text-2xl mt-1">You have {myClasses.length} Scheduled Sessions This Week</h2>
            <p className="text-xs text-indigo-100/80 mt-1">Department of Computer Science & AI • Semester 6 Coordinator</p>
          </div>
          <button
            onClick={() => setTab('attendance')}
            className="px-5 py-3 rounded-xl bg-white text-indigo-900 font-bold text-xs shadow-lg hover:bg-indigo-50 transition w-fit"
          >
            Launch Smart Attendance →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {myClasses.map((cls) => (
            <div key={cls.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <StatusBadge status={cls.day} />
                  <span className="text-xs font-mono font-bold text-slate-500">{cls.time}</span>
                </div>
                <h3 className="font-heading font-bold text-lg">{cls.subject}</h3>
                <p className="text-xs text-slate-500 mt-1">{cls.room} • Code: {cls.code}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedSubject(`${cls.subject} (${cls.code})`);
                  setTab('attendance');
                }}
                className="mt-5 w-full py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition"
              >
                Mark Session Attendance
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 2: SMART ATTENDANCE MARKER
  // --------------------------------------------------------------------------
  if (tab === 'attendance') {
    const counts = Object.values(attendanceMap).reduce(
      (acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      },
      { Present: 0, Absent: 0, Late: 0 }
    );

    const handleSaveAttendance = () => {
      setStudents(
        students.map((stu) => {
          const mark = attendanceMap[stu.id] || 'Present';
          const delta = mark === 'Present' ? 1 : mark === 'Late' ? 0 : -2;
          const updatedAtt = Math.min(100, Math.max(50, stu.attendance + delta));
          return { ...stu, attendance: updatedAtt };
        })
      );
      triggerToast(`Attendance saved for ${selectedSubject}! Student attendance rings updated.`);
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-xl">Smart One-Click Attendance Register</h2>
            <p className="text-xs text-slate-500">Select session & toggle Present / Late / Absent pills below</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              <option>Deep Learning & Neural Nets (CS-601)</option>
              <option>Advanced Algorithms (CS-605)</option>
              <option>NVIDIA DGX Practical Lab (CS-601L)</option>
            </select>

            <button
              onClick={handleSaveAttendance}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition"
            >
              Save & Sync Attendance
            </button>
          </div>
        </div>

        {/* Live Summary Pills */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-center">
            <div className="font-heading font-extrabold text-2xl text-emerald-700 dark:text-emerald-300">{counts.Present}</div>
            <div className="text-xs font-semibold text-emerald-600">Present</div>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-center">
            <div className="font-heading font-extrabold text-2xl text-amber-700 dark:text-amber-300">{counts.Late}</div>
            <div className="text-xs font-semibold text-amber-600">Late</div>
          </div>
          <div className="p-4 rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-center">
            <div className="font-heading font-extrabold text-2xl text-rose-700 dark:text-rose-300">{counts.Absent}</div>
            <div className="text-xs font-semibold text-rose-600">Absent</div>
          </div>
        </div>

        {/* Student Roster */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {students.map((stu) => {
            const currentStatus = attendanceMap[stu.id] || 'Present';
            return (
              <div key={stu.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-sm">{stu.name} <span className="font-mono text-xs text-slate-400">({stu.rollNo})</span></div>
                  <div className="text-xs text-slate-500">{stu.program} • Overall: {stu.attendance}%</div>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['Present', 'Late', 'Absent']).map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setAttendanceMap({ ...attendanceMap, [stu.id]: opt })}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                        currentStatus === opt
                          ? opt === 'Present'
                            ? 'bg-emerald-600 text-white'
                            : opt === 'Late'
                            ? 'bg-amber-500 text-white'
                            : 'bg-rose-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 3: GRADEBOOK & STUDY MATERIALS UPLOAD
  // --------------------------------------------------------------------------
  const updateMarks = (gradeId, field, val) => {
    const numeric = Math.max(0, Math.min(field === 'internal' ? 30 : 70, Number(val) || 0));
    setGrades(grades.map((g) => (g.id === gradeId ? { ...g, [field]: numeric } : g)));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Interactive Gradebook */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading font-bold text-lg">Live Internal & End-Sem Gradebook</h3>
            <p className="text-xs text-slate-500">Edit marks directly—grades & Student Portal marksheets recalculate automatically</p>
          </div>
          <button
            onClick={() => triggerToast('All grades synced with Controller of Examinations!')}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
          >
            Publish Marks
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase text-slate-500">
                <th className="py-3 px-3">Student</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3">Internal (30)</th>
                <th className="py-3 px-3">Theory Exam (70)</th>
                <th className="py-3 px-3">Total (100)</th>
                <th className="py-3 px-3">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {grades.map((g) => {
                const total = g.internal + g.exam;
                const gradeObj = computeGrade(total);
                return (
                  <tr key={g.id}>
                    <td className="py-3 px-3 font-semibold">{g.studentName} <span className="text-xs text-slate-400">({g.rollNo})</span></td>
                    <td className="py-3 px-3 text-xs">{g.subject}</td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        min={0}
                        max={30}
                        value={g.internal}
                        onChange={(e) => updateMarks(g.id, 'internal', e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        min={0}
                        max={70}
                        value={g.exam}
                        onChange={(e) => updateMarks(g.id, 'exam', e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                      />
                    </td>
                    <td className="py-3 px-3 font-bold">{total}</td>
                    <td className="py-3 px-3"><StatusBadge status={gradeObj.letter} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Course Resource / Assignment */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!matTitle.trim()) return;
          const newMat = {
            id: `MAT-${Date.now()}`,
            title: matTitle,
            subject: 'Deep Learning & Neural Nets',
            type: matType,
            uploadedBy: 'Dr. Priya Nair',
            date: 'Dec 14, 2026',
            size: '3.4 MB'
          };
          setMaterials([newMat, ...materials]);
          setMatTitle('');
          triggerToast('Resource uploaded! Students can now download it in their Academics tab.');
        }}
        className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4"
      >
        <h3 className="font-heading font-bold text-base">Upload Lecture Notes / Lab Assignment</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={matTitle}
            onChange={(e) => setMatTitle(e.target.value)}
            placeholder="Resource title (e.g., Week 7: Diffusion Models Lab)..."
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          />
          <select
            value={matType}
            onChange={(e) => setMatType(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
          >
            <option>Lecture Notes (PDF)</option>
            <option>Assignment</option>
            <option>Lab Manual</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
          >
            <Upload className="w-4 h-4" />
            <span>Upload to Portal</span>
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// DASHBOARD PORTAL 3: STUDENT PORTAL WORKSPACE
// ============================================================================

function StudentPortalWorkspace({
  tab,
  student,
  timetable,
  grades,
  materials,
  fees,
  setFees,
  notices,
  onOpenNotice,
  onViewReceipt,
  triggerToast
}) {
  // Calculate live CGPA from grades
  const calculatedGpa = useMemo(() => {
    if (!grades.length) return student.cgpa;
    const totalPts = grades.reduce((acc, g) => acc + computeGrade(g.internal + g.exam).points, 0);
    return (totalPts / grades.length).toFixed(2);
  }, [grades, student.cgpa]);

  // --------------------------------------------------------------------------
  // TAB 1: PERSONAL DASHBOARD (Ring Chart, CGPA, Upcoming Classes, Alerts)
  // --------------------------------------------------------------------------
  if (tab === 'personal') {
    const attPct = student.attendance;
    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Welcome Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#1E1B4B] via-indigo-900 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Student Self-Service Hub</span>
            <h2 className="font-heading font-extrabold text-2xl mt-1">Welcome back, {student.name}!</h2>
            <p className="text-xs text-indigo-100/85 mt-1">{student.program} • Roll No: {student.rollNo} • {student.semester}</p>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-xs">
            <span className="text-indigo-200 block">Academic Standing</span>
            <strong className="text-emerald-300 text-sm">Dean’s Merit List</strong>
          </div>
        </div>

        {/* 3-Column Bento Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Circular Attendance Ring Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-5">
            <div className="relative w-24 h-24 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke={attPct >= 75 ? '#10B981' : '#F43F5E'}
                  strokeWidth="3.5"
                  strokeDasharray={`${attPct}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-heading font-extrabold text-lg">
                {attPct}%
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">Overall Attendance</div>
              <div className="font-heading font-bold text-lg mt-0.5">{attPct >= 75 ? 'Eligible for Exams' : 'Low Attendance Alert'}</div>
              <p className="text-xs text-slate-500 mt-1">Min 75% mandatory requirement</p>
            </div>
          </div>

          {/* CGPA Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Current SGPA / CGPA</span>
              <Award className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white my-2">
              {calculatedGpa} <span className="text-sm font-normal text-slate-400">/ 10.0</span>
            </div>
            <div className="text-xs text-emerald-600 font-semibold">Top 5% of Semester 6 Cohort</div>
          </div>

          {/* Fee Status Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Pending Fee Balance</span>
              <CreditCard className="w-5 h-5 text-amber-500" />
            </div>
            <div className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white my-2">
              ₹{fees.filter((f) => f.status !== 'Paid').reduce((a, b) => a + b.amount, 0).toLocaleString()}
            </div>
            <div className="text-xs text-slate-500">Next due date: Dec 28, 2026</div>
          </div>
        </div>

        {/* Upcoming Classes + Personalized Campus Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <h3 className="font-heading font-bold text-base mb-4">Today’s Lecture & Lab Schedule</h3>
            <div className="space-y-3">
              {timetable.slice(0, 3).map((cls) => (
                <div key={cls.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm">{cls.subject}</div>
                    <div className="text-xs text-slate-500">{cls.faculty} • {cls.room}</div>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold">
                    {cls.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <h3 className="font-heading font-bold text-base mb-4">Latest Campus Circulars</h3>
            <div className="space-y-3">
              {notices.slice(0, 3).map((n) => (
                <div
                  key={n.id}
                  onClick={() => onOpenNotice(n)}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-1">
                    <StatusBadge status={n.category} />
                    <span className="text-[11px] text-slate-400">{n.date}</span>
                  </div>
                  <div className="text-xs font-bold line-clamp-1">{n.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 2: ACADEMICS (Exam Results / Marksheet & Study Materials)
  // --------------------------------------------------------------------------
  if (tab === 'academics') {
    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Marksheet / Exam Results */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-lg">Semester 6 Provisional Marksheet</h3>
              <p className="text-xs text-slate-500">Live continuous evaluation & end-semester score breakdown</p>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
              SGPA: {calculatedGpa}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase text-slate-500">
                  <th className="py-3 px-3">Code</th>
                  <th className="py-3 px-3">Course Title</th>
                  <th className="py-3 px-3">Internal (30)</th>
                  <th className="py-3 px-3">End-Sem (70)</th>
                  <th className="py-3 px-3">Total (100)</th>
                  <th className="py-3 px-3">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {grades.map((g) => {
                  const total = g.internal + g.exam;
                  const gr = computeGrade(total);
                  return (
                    <tr key={g.id}>
                      <td className="py-3 px-3 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">{g.code}</td>
                      <td className="py-3 px-3 font-semibold">{g.subject}</td>
                      <td className="py-3 px-3">{g.internal}</td>
                      <td className="py-3 px-3">{g.exam}</td>
                      <td className="py-3 px-3 font-bold">{total}</td>
                      <td className="py-3 px-3"><StatusBadge status={gr.letter} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Study Materials & Assignments Repository */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
          <h3 className="font-heading font-bold text-lg mb-4">Faculty Lecture Notes & Assignments ({materials.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {materials.map((m) => (
              <div key={m.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">{m.type} • {m.subject}</span>
                  <h4 className="font-bold text-sm mt-1">{m.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">Uploaded by {m.uploadedBy} • {m.date} ({m.size})</p>
                </div>
                <button
                  onClick={() => triggerToast(`Downloading "${m.title}"...`)}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-indigo-600 shrink-0 transition"
                  title="Download Resource"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TAB 3: FEE PAYMENT HISTORY & CAMPUS NOTICE BOARD
  // --------------------------------------------------------------------------
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
        <h3 className="font-heading font-bold text-lg mb-4">My Tuition & Exam Fee Ledger</h3>
        <div className="space-y-3">
          {fees.map((f) => (
            <div key={f.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold">{f.id}</span>
                  <StatusBadge status={f.status} />
                </div>
                <div className="font-bold text-sm mt-1">{f.term}</div>
                <div className="text-xs text-slate-500">Due Date: {f.dueDate}</div>
              </div>

              <div className="flex items-center gap-3">
                <div className="font-heading font-extrabold text-lg">₹{f.amount.toLocaleString()}</div>
                {f.status !== 'Paid' ? (
                  <button
                    onClick={() => {
                      setFees((prev) => prev.map((item) => (item.id === f.id ? { ...item, status: 'Paid', paidDate: '2026-12-14', method: 'UPI Instant Pay' } : item)));
                      triggerToast(`Payment of ₹${f.amount.toLocaleString()} successful! Receipt generated.`);
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition"
                  >
                    Pay Online Now
                  </button>
                ) : (
                  <button
                    onClick={() => onViewReceipt(f)}
                    className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                  >
                    View Receipt
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Notice Board */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
        <h3 className="font-heading font-bold text-lg mb-4">University Notice Board</h3>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {notices.map((n) => (
            <div
              key={n.id}
              onClick={() => onOpenNotice(n)}
              className="py-3.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/40 px-2 rounded-xl"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge status={n.category} />
                  <span className="text-xs text-slate-400">{n.date}</span>
                </div>
                <div className="font-semibold text-sm">{n.title}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}