export const PROFILE = {
  name: "Vivek Jagadeesh",
  role: "Cybersecurity Graduate Student · Worcester Polytechnic Institute",
  location: "Worcester, MA",
  bio: (
    <>
      I'm a graduate student at <a href="https://wpi.edu">Worcester Polytechnic Institute</a>, studying cybersecurity and researching systems security in WPI's <a href="https://cake.wpi.edu"> Cake Lab</a>. 
      I currently work as a Student Technical Assistant with the <a href="https://www.ll.mit.edu/r-d/cyber-security-and-information-sciences/secure-resilient-systems-and-technology"> Secure Resilient Systems and Technology group at MIT Lincoln Laboratory</a>. 
    </>
  ),
};

export const RESEARCH = [
  { title: "Kernel Security", blurb: "My primary research interests are in Linux kernel security, particularly defenses that mitigate memory safety errors and cross-subsystem attacks. In the future, I'm interested in researching secure-by-design kernel architectures. " }, 
  { title: "Compiler-Based Defenses", blurb: "I am also interested in developing the compiler infrastructure needed to integrate defenses into the kernel. Specifically, I want to explore how object lifetimes can be used to identify and protect security-relevant kernel operations when simple source-level edits are insufficient." },
 { title: "Binary Reverse Engineering", blurb: "Reverse engineering is a growing research interest of mine. In particular, I want to examine embedded firmware and systems software, uncover malicious functionality hidden in their binaries, and develop techniques that work even when decompilers lag behind new programming languages." },

];

export const NEWS = [
  { date: "Sep 2026", tag: "Media",    body: <>I was featured in <a href="https://www.ll.mit.edu/news/summer-research-interns-take-national-security-challenges" target="_blank" rel="noreferrer">a story about my experience at MIT Lincoln Laboratory</a>.</> },
  { date: "Aug 2026", tag: "Experience",    body: <>I'm pleased to be continuing my work at MIT Lincoln Laboratory as a Student Technical Assistant.</> },
  { date: "May 2026", tag: "Experience",    body: <>I'm excited to be starting a cybersecurity research internship at MIT Lincoln Laboratory.</> },
  { date: "May 2026", tag: "Education",    body: <>I graduated from Worcester Polytechnic Institute with a Bachelor of Science in Computer Science. I graduated with high distinction, and earned a concentration in cybersecurity.</> },
  { date: "May 2026", tag: "Projects",    body: <> My Major Qualifying Project (MQP), advised by Professor Robert J. Walls, has been awarded WPI's Provost's MQP Award for the top undergraduate research project in Computer Science.</>},
];

// Each entry in `bullets` may be:
//   "plain text"
//   "text with an [inline link](https://...)"   -> only that phrase becomes a link
//   <>JSX with <a href="...">inline links</a></>
//   { text: "...", href: "..." }                         -> whole bullet is a link
//   { text: "...", links: [{ label: "paper", href: "..." }] }  -> labelled links after the text
// The [label](href) form works anywhere in a bullet string, including the
// `text` field of the object forms.
export const EXPERIENCE = [
  {
    role: "Student Technical Assistant",
    org: "MIT Lincoln Laboratory",
    where: "Lexington, MA",
    dates: "Aug 2026 - Present",
    bullets: [
      "Contributing to the development of Magnetite, an embedded, Rust-based RTOS built on the seL4 microkernel",
    ],
  },
  {
    role: "Systems Security Research Intern",
    org: "MIT Lincoln Laboratory",
    where: "Lexington, MA",
    dates: "May 2026 - Aug 2026",
    bullets: [
      "Built a Clang-based transpiler to instrument [Hardware Assisted Kernel Compartmentalization](https://www.ndss-symposium.org/ndss-paper/auto-draft-257/) in the Linux kernel.",
      "Designed a two-pass AST pipeline using cross-AST imports and targeted transformations for minimal patches.",
      "Created a regression test suite to compare output against expected patches for instrumentation correctness.",
      "Instrumented PAC and MTE primitives in kernel source to provide hardware-backed compartment isolation.",
      "Compartmentalized IPv6 loadable kernel module using the transpiler, validating correctness by exercising the network stack within QEMU and BusyBox"
    ],
  },
  {
    role: "Software Engineering Intern",
    org: "Waters Corporation",
    where: "Milford, MA",
    dates: "Jun 2025 – Aug 2025",
    bullets: [
      "Led the design and development of a Retrieval Augmented Generation (RAG) chatbot to streamline order support for Waters.com customers.",
      "Utilized Nova Lite for response generation and AWS Bedrock to build an OpenSearch powered knowledge base.",
      "Built a websocket layer to enable real-time communication between the React user frontend and AWS Lambda Functions.",
      "Developed an agent flow that allows customers to re-order previous purchases using natural language through the chatbot interface.",
      "Created a secure token verification system to authenticate users and safeguard sensitive data.",
      "Actively participated in Agile ceremonies and delivered projects updated to senior leadership.",
    ],
  },
  {
    role: "Peer Learning Assistant",
    org: "Worcester Polytechnic Institute",
    where: "Worcester, MA",
    dates: "June 2024 – May 2026",
    bullets: [
      "CS 3013 - Operating Systems (C/C++), E Term 2024, A term 2024, A term 2025.",
      "CS 3733 - Software Engineering (JavaScript/Python/Flask), B Term 2024, C Term 2025.",
      "CS 2102 - Object Oriented Design Concepts (Java), B Term 2025."
    ],
  },
];

export const PROJECTS = [
  { name: "Compiler-informed decompilation",  year: "2026-Present", desc: "Researching the development of a decompiler which uses knowledge of the original compiler to recover source code effectively from compiled binaries.", stack: ["ANGR", "Rust", "Decompilation", "Reverse Engineering"]},
  { name: "Reverse Engineering course development",  year: "2026-Present", desc: "Developing the curriculum and syllabus for CS 4402: Reverse Engineering at Worcester Polytechnic Institute by researching modern reverse engineering techniques, instructional methodologies, and decompilation and binary analysis tools.", stack: ["Ghidra", "Course Design", "Reverse Engineering"]},
  { name: "Secure Memory Allocator for the Linux Kernel",  year: "2025-Present", desc: "An ARM MTE enabled secure memory allocator that mitigates use-after-free vulnerabilities in the Linux kernel. Designed and implemented prototype in the Linux kernel, running on the Google Pixel 9A.", stack: ["C", "Linux Kernel", "ARM MTE", "Memory Safety", "Kernel Development"]},
  { name: "Smart Grid Security: ANSI PSEM MITM attack simulation",     year: "2025", desc: "A simulation of a Man-in-the-Middle attack against the ANSI Protocol Specification for Electricity Meters (PSEM). Implemented the protocol on Arduino Mega 2560 boards, and performed the MITM attack over UART using a logic analyzer.", stack: ["Arduino", "Networks"], links: [{ label: "github", href: "https://github.com/vivekjag1/Smart-Grid-Security-CS-4404"}]},
];

// export const COURSES = [
//   { code: "CS 578",  title: "Cryptography & Data Security",            term: "Fall 2025"   },
//   { code: "CS 4404",  title: "Networks Security",                      term: "C-term 2025"   },
//   { code: "CS 3013", title: "Operating Systems",                       term: "A-term 2023"   },
//   { code: "CS 2011",  title: "Machine Organization and Assembly Language",                    term: "D-term 2023" },
//   { code: "CS 584",  title: "Design and Analysis of Algorithms",  term: "Fall 2025" },
//   { code: "CS 3733",  title: "Software Engineering",              term: "D-term 2024" },

// ];

export const CONTACT = [
  { lbl: "email",    val: "vivekjag1@gmail.com", href: "mailto:vivekjag1@gmail.com" },
  { lbl: "github",   val: "github.com/vivekjag1",  href: "https://github.com/vivekjag1" },
  { lbl: "linkedin", val: "in/vivek-jagadeesh",  href: "https://www.linkedin.com/in/vivek-jagadeesh/" },
  { lbl: "cv",       val: "resume.pdf",         href: "resume.pdf", download:"resume.pdf" },
];

// expose for app.jsx
Object.assign(window, { PROFILE, RESEARCH, NEWS, EXPERIENCE, PROJECTS, CONTACT });
