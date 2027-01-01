import attendance from '../assets/attendance.webp';
import billSplit from '../assets/billSplit.webp';
import portfolio from '../assets/portfolio.webp';

export const profile = {
  name: 'Alvin R. Lagoras',
  shortName: 'Alvin Lagoras',
  roles: ['SOC Analyst L1', 'IT Support Specialist', 'Network Troubleshooter', 'IoT Systems Builder'],
  headline: 'SOC Analyst L1 · IT Support & IoT Systems · Networking',
  location: 'Minglanilla, Cebu, Philippines',
  email: 'alvinlag94@gmail.com',
  cvUrl: '/Alvin-Lagoras-CV.pdf',
  summary:
    'BSIT graduate and IT technician with 4+ years of hands-on experience in computer hardware and network troubleshooting, system configuration, and technical support. Trained in cybersecurity and network fundamentals, with working knowledge of Wireshark packet analysis, Windows Server configuration, and virtual machines in VirtualBox and Hyper-V.',
  goal:
    'I am looking for an entry-level SOC Analyst L1 role, where I can bring the same troubleshooting discipline to security monitoring, alert triage, and incident escalation.',
  socials: {
    github: 'https://github.com/MrQuby',
    linkedin: 'https://www.linkedin.com/in/alvin-lagoras-723959332',
    facebook: 'https://www.facebook.com/share/15yVPDsazQ/',
  },
};

export const stats = [
  { value: '4+', label: 'Years in IT & hardware' },
  { value: '8', label: 'Certifications' },
  { value: '#39', label: 'Rank on Cyber404.net' },
  { value: '2nd', label: 'Place, CTF challenge' },
];

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: 'IT Technician',
    company: "St. Cecilia's College Cebu, Inc.",
    location: 'Minglanilla, Cebu',
    period: 'Mar 2026 – Nov 2026',
    points: [
      'Diagnosed and resolved hardware, software, and network issues across school computer labs and offices.',
      'Installed, configured, and maintained operating systems and applications on user workstations.',
      'Resolved network infrastructure issues across modems, routers, switches, and cabling for multiple departments.',
      'Supported staff and faculty, and documented recurring issues for follow-up.',
    ],
  },
  {
    role: 'IT Support Intern',
    company: 'DOCPC Computers',
    location: 'Naga City, Cebu',
    period: 'Jan 2026 – Mar 2026',
    points: [
      'Performed computer repair, software installation, and network troubleshooting for walk-in and corporate customers.',
      'Diagnosed hardware faults and restored systems to working condition.',
    ],
  },
  {
    role: 'Arcade Technician',
    company: 'Fun Nation',
    location: 'Mandaue City, Cebu',
    period: 'Sep 2019 – Feb 2021',
    points: [
      'Maintained and repaired electronic and computer-based arcade equipment to minimize downtime.',
      'Applied circuit-level troubleshooting skills from electronics training.',
    ],
  },
  {
    role: 'Computer Technician',
    company: 'Freesoul Cyber Gadgets',
    location: 'Mandaue City, Cebu',
    period: 'Mar 2018 – Sep 2019',
    points: [
      'Repaired and maintained desktops, laptops, and peripherals; installed software and reinstalled operating systems.',
      'Provided technical assistance to customers and documented recurring issues for follow-up.',
    ],
  },
];

export type SkillGroup = { title: string; icon: IconName; items: string[] };

export type IconName = 'shield' | 'alert' | 'server' | 'network' | 'chip' | 'wrench' | 'code';

export const skills: SkillGroup[] = [
  {
    title: 'Security & Monitoring',
    icon: 'shield',
    items: ['Wazuh SIEM', 'Cybersecurity fundamentals', 'Network traffic analysis', 'Wireshark packet analysis'],
  },
  {
    title: 'Threat Awareness',
    icon: 'alert',
    items: ['Phishing', 'Malware', 'Brute-force attacks', 'CTF challenges'],
  },
  {
    title: 'Systems & Virtualization',
    icon: 'server',
    items: ['Proxmox VE', 'Windows', 'Windows Server', 'Hyper-V', 'VirtualBox', 'OS installation & recovery'],
  },
  {
    title: 'Networking',
    icon: 'network',
    items: ['TCP/IP', 'LAN setup', 'VLANs', 'QoS', 'Dual-WAN failover', 'Connectivity diagnostics'],
  },
  {
    title: 'IoT & Embedded',
    icon: 'chip',
    items: ['Arduino', 'ESP32', 'GSM / GPS modules', 'RFID'],
  },
  {
    title: 'Hardware',
    icon: 'wrench',
    items: ['PC & laptop repair', 'Component-level diagnostics', 'Electronics servicing'],
  },
];

export type Project = {
  title: string;
  kind: 'Lab' | 'Training' | 'Build';
  featured?: boolean;
  description: string;
  tags: string[];
  image?: string;
  demoLink?: string;
  codeLink?: string;
};

export const labs: Project[] = [
  {
    title: 'Home Network & Mini Data Center',
    kind: 'Lab',
    featured: true,
    description:
      "A small server rack in a data cabinet with a router, access point, and unmanaged switches. Dual-WAN from two ISPs provides redundancy and failover; VLANs segment the network and Smart QoS prioritizes traffic. A Proxmox VE host runs the lab's virtual machines, including a Wazuh SIEM for log collection and security monitoring.",
    tags: ['Proxmox VE', 'Wazuh SIEM', 'VLANs', 'Dual-WAN', 'Failover', 'QoS', 'Rack build'],
  },
  {
    title: 'Cybersecurity Training — Cyber404.net',
    kind: 'Training',
    description:
      'Ongoing hands-on security practice on the Cyber404.net platform, currently ranked 39th. Covers traffic analysis, threat identification, and challenge-based problem solving.',
    tags: ['Rank #39', 'Hands-on labs', 'Threat analysis'],
  },
];

export const builds: Project[] = [
  {
    title: 'RFID Gate Attendance System',
    kind: 'Build',
    description:
      'RFID-based gate attendance with a web dashboard that logs entries in real time, combining embedded hardware with a cloud backend.',
    tags: ['RFID', 'React', 'Firebase', 'Tailwind CSS'],
    image: attendance,
    demoLink: 'https://rfid-attendance-monitor.vercel.app/',
    codeLink: 'https://github.com/MrQuby',
  },
  {
    title: 'Bill Split',
    kind: 'Build',
    description: 'A web app for splitting shared expenses between friends and tracking who owes what.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    image: billSplit,
    codeLink: 'https://github.com/MrQuby',
  },
  {
    title: 'Personal Portfolio',
    kind: 'Build',
    description: 'This site: a responsive portfolio built with React, TypeScript, and Tailwind CSS, deployed on Vercel.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    image: portfolio,
    demoLink: 'https://portfolio-alvin-lagoras.vercel.app/',
    codeLink: 'https://github.com/MrQuby',
  },
];

// Add a public credential link as `verifyUrl` to show a "Verify" link on the card.
export const certifications: { name: string; issuer: string; highlight?: boolean; verifyUrl?: string }[] = [
  { name: 'Google IT Support Professional Certificate', issuer: 'Google · Coursera', highlight: true },
  { name: 'Certified Cybersecurity Professional', issuer: 'Appkademiya', highlight: true },
  { name: 'Cybersecurity Fundamentals CTF Challenge — 2nd Place', issuer: 'Blackstridecyber', highlight: true },
  { name: 'Cybersecurity Fundamentals', issuer: 'Blackstridecyber' },
  { name: 'Network Fundamentals', issuer: 'Blackstridecyber' },
  { name: 'Certified IT Support Specialist', issuer: 'Appkademiya' },
  { name: 'Computer System Servicing NC II', issuer: 'TESDA' },
  { name: 'Electronic Products Assembly Servicing NC II', issuer: 'TESDA' },
];

// Shown under the hero as quick proof points
export const credentials = [
  { label: 'Google IT Support', sub: 'Professional Certificate' },
  { label: 'CTF 2nd Place', sub: 'Blackstridecyber' },
  { label: 'Cyber404 #39', sub: 'Platform ranking' },
  { label: 'TESDA NC II ×2', sub: 'CSS · EPAS' },
];

// Home lab topology for the diagram. Rename the VLANs to match your real setup.
export const homeLab = {
  wan: ['ISP 1 · WAN 1', 'ISP 2 · WAN 2'],
  router: { name: 'Dual-WAN Router', note: 'failover · Smart QoS' },
  switch: 'Switches',
  ap: 'Access Point',
  server: { name: 'Proxmox VE', note: 'hypervisor host' },
  siem: { name: 'Wazuh SIEM', note: 'VM · security monitoring' },
  vlans: ['VLAN 10', 'VLAN 20 · Wi-Fi'],
};

export const awards = ['Excellence in the field of Computer System Servicing'];

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: "St. Cecilia's College Cebu, Inc.",
  location: 'Ward II, Minglanilla, Cebu',
  date: 'May 2026',
};
