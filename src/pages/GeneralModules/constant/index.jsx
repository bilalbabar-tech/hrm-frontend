export const FACTORS = [
  "Quality of Work",
  "Efficiency & Effectiveness of Work",
  "Job Knowledge / Understanding",
  "Cooperation with Colleagues",
  "Initiative & Responsibility",
  "Attitude towards Job",
  "Dependability",
  "Punctuality",
  "Understanding & Following Directions",
  "Decision Making & Problem Solving",
  "Adaptability",
  "Professionalism",
  "Safety & Health",
  "Personal Appearance & Hygiene",
];

export const RATING_SCALE = [
  { value: 1, title: "Needs Improvement", description: "Frequently fails to meet expectations." },
  { value: 2, title: "Below Expectations", description: "Occasionally fails to meet expectations." },
  { value: 3, title: "Meets Expectations", description: "Consistently meets and occasionally exceeds expectations." },
  { value: 4, title: "Exceeds Expectations", description: "Consistently meets and frequently exceeds expectations." },
  { value: 5, title: "Outstanding", description: "Consistently far exceeds expectations." },
];

export const INITIAL_TEAM = [
  { id: "EMP-1024", name: "Ahmed Raza", designation: "Frontend Developer", department: "Engineering", manager: "Muhammad Bilal", status: "Not Started", avatar: "AR" },
  { id: "EMP-1031", name: "Ayesha Khan", designation: "UI/UX Designer", department: "Design", manager: "Muhammad Bilal", status: "Draft", avatar: "AK" },
  { id: "EMP-1042", name: "Usman Ali", designation: "Backend Developer", department: "Engineering", manager: "Muhammad Bilal", status: "Submitted", avatar: "UA" },
  { id: "EMP-1050", name: "Sara Ahmed", designation: "QA Engineer", department: "Quality Assurance", manager: "Muhammad Bilal", status: "Not Started", avatar: "SA" },
];

export const INITIAL_EVALUATIONS = [
  {
    id: "EVAL-2026-001",
    employeeId: "EMP-1042",
    employeeName: "Usman Ali",
    designation: "Backend Developer",
    department: "Engineering",
    evaluator: "Muhammad Bilal",
    period: "2026",
    status: "Submitted",
    submittedAt: "Nov 10, 2026",
    ratings: FACTORS.map((factor, index) => ({ factor, rating: [4, 4, 5, 4, 3, 4, 4, 5, 4, 4, 4, 5, 4, 4][index], comments: "Consistently demonstrates a positive contribution in this area." })),
    evaluatorComments: "Usman has demonstrated strong technical ownership and consistent delivery throughout the review period. He should continue improving documentation and cross-team communication.",
    overallAssessment: "Exceeds Expectations",
    finalNotes: "Continue developing technical leadership and knowledge-sharing practices.",
    hodSignature: "Muhammad Bilal",
    signatureDate: "2026-11-10",
    employeeResponse: { decision: null, remarks: "" },
  },
];