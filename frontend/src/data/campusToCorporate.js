import { assetUrl } from '../utils/assetUrl';

export const C2C_AUDIENCES = [
  {
    title: 'Colleges & Universities',
    description: 'Campus training, placement preparation, aptitude bootcamps, and career readiness.',
    icon: 'GraduationCap',
    accent: 'purple',
  },
  {
    title: 'Corporates & Businesses',
    description: 'Employee upskilling, digital productivity, AI tools, and leadership development.',
    icon: 'Briefcase',
    accent: 'plum',
  },
  {
    title: 'Schools & Educators',
    description: 'Digital literacy, communication mastery, pedagogy, and teacher empowerment.',
    icon: 'School',
    accent: 'emerald',
  },
  {
    title: 'Youth & Communities',
    description: 'Employability missions, practical skill training, and empowerment initiatives.',
    icon: 'Users',
    accent: 'orange',
  },
];

export const C2C_CATEGORIES = [
  {
    id: 'career-employability',
    title: 'Career & Employability',
    shortDesc: 'Prepare students and graduates for campus recruitment, interviews, and workplace confidence.',
    icon: 'Target',
    accentHex: '#F2C230',
    badgeClass: 'bg-[#F2C230]/15 text-[#F2C230] border-[#F2C230]/35',
    topBarClass: 'bg-[#F2C230]',
    bulletClass: 'text-[#F2C230]',
  },
  {
    id: 'corporate-professional',
    title: 'Corporate & Professional Development',
    shortDesc: 'Upgrade workforce productivity, technical awareness, and managerial excellence.',
    icon: 'Building2',
    accentHex: '#3B82F6',
    badgeClass: 'bg-[#3B82F6]/15 text-[#BFDBFE] border-[#3B82F6]/40',
    topBarClass: 'bg-[#3B82F6]',
    bulletClass: 'text-[#93C5FD]',
  },
  {
    id: 'digital-technology',
    title: 'Digital & Technology Skills',
    shortDesc: 'Build digital independence, practical AI fluency, and modern online brand capability.',
    icon: 'Cpu',
    accentHex: '#60A5FA',
    badgeClass: 'bg-[#142D57] text-white border-[#3B63A3]',
    topBarClass: 'bg-[#60A5FA]',
    bulletClass: 'text-[#93C5FD]',
  },
  {
    id: 'entrepreneurship-innovation',
    title: 'Entrepreneurship & Innovation',
    shortDesc: 'Cultivate creative problem-solving, design thinking, and startup launch readiness.',
    icon: 'Lightbulb',
    accentHex: '#D9383A',
    badgeClass: 'bg-[#D9383A]/15 text-[#FCA5A5] border-[#D9383A]/40',
    topBarClass: 'bg-[#D9383A]',
    bulletClass: 'text-[#FCA5A5]',
  },
  {
    id: 'education-community',
    title: 'Education & Community Empowerment',
    shortDesc: 'Empower educators, rural youth, and women with 21st-century teaching and career skills.',
    icon: 'HeartHandshake',
    accentHex: '#10B981',
    badgeClass: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35',
    topBarClass: 'bg-emerald-400',
    bulletClass: 'text-emerald-300',
  },
];

export const C2C_PROGRAMS = [
  // Category 1 – Career & Employability
  {
    slug: 'employability-skills-development-program',
    categoryId: 'career-employability',
    name: 'Employability Skills Development Program',
    shortDesc: 'Builds communication, confidence, and career readiness for job seekers and students.',
    objective:
      'A focused program designed to transform students and fresh graduates into confident, job-ready professionals by strengthening communication, interview readiness, and overall workplace adaptability.',
    whatYouLearn: [
      'Professional communication & spoken English',
      'Personality & confidence building',
      'Resume writing & interview preparation',
      'Aptitude & structured problem-solving',
      'Corporate etiquette & workplace behaviour',
      'Basic digital productivity skills (MS Office & collaboration tools)',
    ],
    keyModules: [
      { title: 'Communication & Soft Skills', detail: 'Spoken English, email etiquette, active listening, and confident presentations.' },
      { title: 'Resume Writing & Interview Preparation', detail: 'ATS-friendly CV structuring, HR questions, and real interview simulations.' },
      { title: 'Personality & Grooming', detail: 'Body language, professional presence, dressing etiquette, and growth mindset.' },
      { title: 'Workplace Etiquette', detail: 'Corporate behaviour, accountability, teamwork, and everyday digital tools.' },
    ],
    outcome:
      'Participants gain strong communication, presentation, and adaptability skills to step confidently into any corporate environment.',
    targetAudience: 'Students, fresh graduates, job seekers, and early-career professionals.',
    format: 'On-campus workshops, online live cohorts, or blended intensives (2 days to 40 hours).',
    highlights: ['Expert trainers', 'Practical interactive sessions', 'Real interview simulations', 'Completion certificate', 'Institutional customization'],
  },
  {
    slug: 'placement-oriented-training-program',
    categoryId: 'career-employability',
    name: 'Placement-Oriented Training Program',
    shortDesc: 'End-to-end campus placement preparation covering aptitude, soft skills, and interviews.',
    objective:
      'A structured training program engineered to help college students and job seekers clear campus placements, aptitude rounds, group discussions, and technical/HR interviews with confidence.',
    whatYouLearn: [
      'Quantitative aptitude & logical reasoning',
      'Core technical fundamentals (IT / Non-IT)',
      'HR & technical interview handling skills',
      'Group discussion practice with scoring',
      'ATS-friendly resume & profile building',
      'Communication & confidence enhancement',
    ],
    keyModules: [
      { title: 'Aptitude & Logical Reasoning', detail: 'Quantitative ability, analytical reasoning, verbal comprehension, and timed practice tests.' },
      { title: 'Technical Skill Basics', detail: 'Domain fundamentals tailored for IT and Non-IT recruitment tracks.' },
      { title: 'Group Discussions & HR Interviews', detail: 'Evaluated GD rounds, behavioral answers, and mock HR/technical interview panels.' },
      { title: 'Mock Placement Drives & Resume Building', detail: 'Simulated campus hiring drives with personalized feedback and CV review.' },
    ],
    outcome: 'Students become industry-ready and measurably improve their campus and off-campus placement success rate.',
    targetAudience: 'Final-year students, pre-final-year cohorts, graduates, and campus placement candidates.',
    format: 'Structured multi-day bootcamps or semester-integrated placement tracks (Offline / Online / Hybrid).',
    highlights: ['Industry-expert trainers', 'Real placement simulations', 'Mock tests & scorecards', 'Personalized feedback', 'Certificate on completion'],
  },
  {
    slug: 'career-guidance-life-skills-development-program',
    categoryId: 'career-employability',
    name: 'Career Guidance & Life Skills Development Program',
    shortDesc: 'Helps students identify career paths, strengths, and life goals through mentorship.',
    objective:
      'A mentorship-led program designed to help students and young professionals discover the right career direction and build essential life skills for sustained personal and professional growth.',
    whatYouLearn: [
      'Career planning & structured goal setting',
      'Strengths, aptitude & interest mapping',
      'Decision-making & critical problem-solving',
      'Communication & personality development',
      'Time management & self-discipline',
      'Emotional intelligence & stress management',
    ],
    keyModules: [
      { title: 'Identifying Strengths & Career Mapping', detail: 'Self-assessment, industry pathway insights, and personalized career roadmaps.' },
      { title: 'Goal Setting & Decision Making', detail: 'Practical frameworks for academic choices, higher studies, and job transitions.' },
      { title: 'Emotional Intelligence', detail: 'Self-awareness, empathy, handling setbacks, and positive mindset habits.' },
      { title: 'Work-Life Balance & Motivation', detail: 'Stress management, ethics, teamwork, and sustainable personal productivity.' },
    ],
    outcome: 'Students gain clarity, confidence, and practical direction for their academic and career journey.',
    targetAudience: 'High school students, undergraduates, postgraduates, and early-career learners.',
    format: 'Interactive mentoring seminars, 1-day guidance camps, or multi-session campus programs.',
    highlights: ['Career roadmap worksheets', 'Strength mapping exercises', 'Interactive mentorship', 'Real-world industry perspectives'],
  },
  {
    slug: 'communication-personality-enhancement-program',
    categoryId: 'career-employability',
    name: 'Communication & Personality Enhancement Program',
    shortDesc: 'Focuses on spoken English, presentation skills, and self-confidence.',
    objective:
      'Strengthen verbal, non-verbal, and written communication skills for campus, interviews, and workplace situations while elevating confidence, grooming, positive attitude, and emotional balance.',
    whatYouLearn: [
      'Foundations of clear, empathetic communication',
      'Spoken English, vocabulary & articulation',
      'Body language & executive presence',
      'Grooming, etiquette & formal communication',
      'Public speaking & overcoming stage fear',
      'Interpersonal rapport & team collaboration',
    ],
    keyModules: [
      { title: 'Foundations of Effective Communication', detail: 'Overcoming barriers, clarity of thought, active listening, and empathetic responses.' },
      { title: 'Spoken English & Pronunciation', detail: 'Conversational fluency, sentence accuracy, voice modulation, and confident articulation.' },
      { title: 'Public Speaking & Presentation', detail: 'Structuring compelling talks, slide storytelling, and overcoming stage hesitation.' },
      { title: 'Personality Grooming & Body Language', detail: 'Posture, eye contact, formal etiquette, telephone/email/social media manners.' },
      { title: 'Emotional Intelligence & Teamwork', detail: 'Handling criticism, staying calm under pressure, conflict respect, and collaboration.' },
    ],
    outcome:
      'Participants communicate clearly and confidently in English, display polished body language and presence, and build mature professional relationships.',
    targetAudience: 'College students, placement batches, young professionals, and educators.',
    format: 'Flexible 2–3 day workshop or 30–40 hour intensive program (Classroom / Online Live / Blended).',
    highlights: ['Role plays & group discussions', 'Recorded presentation feedback', 'Grooming & etiquette guides', 'Mock interview practice'],
  },

  // Category 2 – Corporate & Professional Development
  {
    slug: 'corporate-upskilling-workshop',
    categoryId: 'corporate-professional',
    name: 'Corporate Upskilling Workshop',
    shortDesc: 'Enhances productivity, digital literacy, and leadership among employees.',
    objective:
      'A high-impact corporate training intervention designed to upgrade your existing workforce — enabling teams to adapt to shifting business demands, harness digital productivity tools, and deliver higher stakeholder value.',
    whatYouLearn: [
      'Prioritization, accountability & AI productivity workflows',
      'Clear business email, report & cross-functional communication',
      'Everyday data literacy & digital security hygiene',
      'Inclusive teamwork & constructive feedback practices',
    ],
    keyModules: [
      { title: 'AI & Digital Productivity Tools', detail: 'Task planning, deadline management, workflow automation, and proactive accountability.' },
      { title: 'Communication & Collaboration', detail: 'Concise email and report writing, effective meetings, virtual collaboration, and stakeholder alignment.' },
      { title: 'Digital & Data Skills for Everyday Work', detail: 'Office tools mastery, reading reports, spotting trends, data privacy, and cyber hygiene.' },
      { title: 'Workplace Etiquette', detail: 'Working across diverse styles, giving/receiving feedback, and embodying company values.' },
    ],
    outcome:
      'Employees become measurably more productive, digitally capable, and team-driven — improving deliverable quality and turnaround speed.',
    targetAudience: 'Early-career employees, team leads, functional departments, and corporate high-potential talent.',
    format: 'Customizable 1-day workshop or modular multi-day series (On-site / Virtual / Blended) with optional pre/post assessments.',
    highlights: ['Industry-specific case studies', 'Pre & post impact assessments', 'Interactive role plays', 'Actionable team playbooks'],
  },
  {
    slug: 'technical-professional-development-seminar',
    categoryId: 'corporate-professional',
    name: 'Technical & Professional Development Seminar',
    shortDesc: 'Awareness sessions and tech seminars for students and working professionals.',
    objective:
      'An inspiring, practical seminar equipping students and working professionals with emerging technology insights, evolving industry expectations, and core professional habits needed to stay competitive.',
    whatYouLearn: [
      'Emerging technologies & industry shifts',
      'Professional communication & workplace presence',
      'High-growth career roles in tech & non-tech sectors',
      'Productivity suites & modern collaboration tools',
      'Entrepreneurship insights & personal branding',
    ],
    keyModules: [
      { title: 'AI & Future Technologies', detail: 'Practical overview of AI, cloud platforms, cybersecurity, and modern software ecosystems.' },
      { title: 'Career Trends & Opportunities', detail: 'In-demand roles, employer expectations, and bridging current campus-to-industry skill gaps.' },
      { title: 'Entrepreneurship Insights', detail: 'Intrapreneurship mindset, turning technical ideas into viable business value.' },
      { title: 'Personal Branding & Productivity', detail: 'CV/LinkedIn positioning, communication skills, and workplace collaboration tools.' },
    ],
    outcome: 'Participants gain awareness, motivation, and futuristic insights to navigate modern technology-driven careers.',
    targetAudience: 'College students, faculty, graduates, and working professionals across disciplines.',
    format: 'Half-day / 1-day keynote seminars, department fests, or virtual webinar series.',
    highlights: ['Industry expert speakers', 'Live practical demos', 'Interactive Q&A sessions', 'E-certificate provided'],
  },
  {
    slug: 'leadership-management-excellence-program',
    categoryId: 'corporate-professional',
    name: 'Leadership & Management Excellence Program',
    shortDesc: 'Builds leadership qualities, decision-making, and people management skills.',
    objective:
      'Develop strong foundational leadership, strategic thinking, and people-management capabilities — equipping participants to make sound decisions, resolve conflicts constructively, and lead high-performing teams.',
    whatYouLearn: [
      'Leadership styles, self-awareness & emotional intelligence',
      'Assertive communication & stakeholder management',
      'Goal setting, KPIs, delegation & performance coaching',
      'Structured problem-solving & decision-making under pressure',
      'Conflict resolution, change management & ethical leadership',
    ],
    keyModules: [
      { title: 'Leadership Styles & Mindset', detail: 'Difference between leadership and management, self-management, and personal leadership brand.' },
      { title: 'Team Handling & Conflict Resolution', detail: 'Forming high-trust teams, KPI tracking, coaching, and handling difficult conversations empathetically.' },
      { title: 'Problem Solving & Decision Making', detail: 'Data-informed analysis, risk evaluation, and navigating ambiguity with accountability.' },
      { title: 'Strategic Thinking & Ethics', detail: 'Aligning team execution with organizational vision, leading change, and building inclusive integrity.' },
    ],
    outcome: 'Participants evolve into responsible, inspiring leaders equipped with practical templates for projects, teams, and management roles.',
    targetAudience: 'First-time managers, team leads, student leaders, management trainees, and educators.',
    format: '2-day intensive bootcamp or 25–40 hour certification track with simulations and case studies.',
    highlights: ['Leadership simulations', 'Practical KPI & delegation templates', 'Self-assessments', 'Case-driven workshops'],
  },

  // Category 3 – Digital & Technology Skills
  {
    slug: 'digital-literacy-computer-fundamentals-program',
    categoryId: 'digital-technology',
    name: 'Digital Literacy & Computer Fundamentals Program',
    shortDesc: 'Hands-on digital skill training — from basic computer operations to online tools.',
    objective:
      'A beginner-friendly, hands-on program building essential computer literacy, office productivity fluency, and safe online habits required for education, employment, and everyday digital independence.',
    whatYouLearn: [
      'Hardware, software & operating system basics',
      'Typing, file organization & PDF workflows',
      'Internet navigation & online search confidence',
      'MS Office & Google Workspace essentials',
      'Professional email etiquette & digital hygiene',
    ],
    keyModules: [
      { title: 'Basic Computer & Internet Usage', detail: 'OS fundamentals, hardware/software navigation, browsing, and reliable search skills.' },
      { title: 'MS Office & Google Workspace', detail: 'Practical Word, Excel, PowerPoint, Docs, Sheets, and cloud collaboration.' },
      { title: 'Online Communication & File Management', detail: 'Email attachments, cloud folders, online forms, and digital submissions.' },
      { title: 'Cyber Safety & Data Handling', detail: 'Password hygiene, phishing awareness, privacy settings, and safe browsing habits.' },
    ],
    outcome: 'Learners become digitally independent, safe, and confident across modern academic and workplace environments.',
    targetAudience: 'Students, beginners, job seekers, homemakers, and community cohorts seeking digital confidence.',
    format: 'Hands-on lab sessions, classroom batches, or guided online workshops.',
    highlights: ['Step-by-step hands-on lab practice', 'Real-life everyday exercises', 'Beginner-friendly pacing', 'Completion certificate'],
  },
  {
    slug: 'ai-awareness-future-technology-program',
    categoryId: 'digital-technology',
    name: 'AI Awareness & Future Technology Program',
    shortDesc: 'Introduces Artificial Intelligence, automation, and emerging tech for all learners.',
    objective:
      'Demystify Artificial Intelligence, automation, and emerging technologies in clear, practical terms without heavy math or coding — showing how industries are transforming and how learners can build future-ready portfolios.',
    whatYouLearn: [
      'Plain-language AI, Machine Learning & Automation foundations',
      'Cloud, IoT, robotics, AR/VR, blockchain & cybersecurity overview',
      'Practical AI productivity workflows across industries',
      'Data privacy, bias, deepfakes & responsible AI ethics',
      '6–12 month personal upskilling roadmap',
    ],
    keyModules: [
      { title: 'Understanding AI, ML & Automation', detail: 'Core concepts plus real-world applications in banking, healthcare, retail, education, and startups.' },
      { title: 'AI in Daily Life & Business', detail: 'How AI assists marketing, finance, HR, design, operations, and software workflows.' },
      { title: 'Ethical AI & Future Careers', detail: 'Misinformation, privacy, bias, regulation trends, and safe transparent AI usage.' },
      { title: 'Hands-on AI Tools & Demos', detail: 'Guided tool demos, group mini-projects, and building an actionable future-skills roadmap.' },
    ],
    outcome: 'Learners clearly understand how to adapt, apply AI responsibly, and thrive in an AI-driven workplace.',
    targetAudience: 'All college disciplines, school senior batches, working professionals, faculty, and business teams.',
    format: '1-day awareness seminar or multi-day credit-linked module (On-campus / Hybrid / Online cohorts).',
    highlights: ['Zero coding prerequisite', 'Live practical tool demos', 'Ethics & safety focus', 'Personal 6–12 month roadmap'],
  },
  {
    slug: 'digital-marketing-personal-branding-program',
    categoryId: 'digital-technology',
    name: 'Digital Marketing & Personal Branding Program',
    shortDesc: 'Trains individuals and professionals to grow digitally with smart marketing.',
    objective:
      'A practical, action-oriented program empowering students, freelancers, entrepreneurs, and professionals to master digital marketing fundamentals and build a credible, high-visibility personal brand online.',
    whatYouLearn: [
      'SEO, SEM, social media & marketing analytics basics',
      'Copywriting, visual content & storytelling strategy',
      'LinkedIn, Instagram & Facebook profile optimization',
      'Online reputation & portfolio building',
      'Canva, scheduling & analytics productivity tools',
    ],
    keyModules: [
      { title: 'Social Media Marketing', detail: 'Platform strategy, engagement mechanics, Reels/content calendars, and audience growth.' },
      { title: 'SEO, Ads & Analytics', detail: 'Keyword discovery, search intent, paid campaign fundamentals, and KPI measurement.' },
      { title: 'Content Creation & Strategy', detail: 'Persuasive copywriting, Canva design systems, storytelling hooks, and consistent publishing.' },
      { title: 'Personal Brand Building', detail: 'Positioning, LinkedIn optimization, portfolio setup, and authentic online credibility.' },
    ],
    outcome: 'Participants learn to create measurable impact, credibility, and career or business visibility online.',
    targetAudience: 'Students, freelancers, entrepreneurs, job seekers, creators, and working professionals.',
    format: 'Hands-on workshops or multi-week guided cohorts (Offline / Online / Hybrid).',
    highlights: ['Live content creation activities', 'LinkedIn & Instagram profile audits', 'Practical tool walkthroughs', 'Certificate on completion'],
  },

  // Category 4 – Entrepreneurship & Innovation
  {
    slug: 'entrepreneurship-startup-development-program',
    categoryId: 'entrepreneurship-innovation',
    name: 'Entrepreneurship & Startup Development Program',
    shortDesc: 'Guides aspiring entrepreneurs on business setup, branding, and marketing strategy.',
    objective:
      'A practical venture-building program guiding aspiring entrepreneurs and student founders from idea validation and business modeling through branding, financial literacy, legal basics, and investor pitching.',
    whatYouLearn: [
      'Idea generation, problem validation & market research',
      'Business Model Canvas, pricing & unit economics',
      'Branding, go-to-market & digital acquisition basics',
      'Startup operations, workflows & early team building',
      'Financial basics, funding routes & MSME compliance',
      'Pitch deck design & investor presentation skills',
    ],
    keyModules: [
      { title: 'Business Planning & Strategy', detail: 'Entrepreneurial mindset, opportunity validation, Business Model Canvas, and pricing strategy.' },
      { title: 'Branding & Marketing', detail: 'Positioning, brand identity essentials, digital channels, and first-customer acquisition.' },
      { title: 'Financial Basics & Funding', detail: 'Budgeting, cash-flow planning, bootstrapping vs. grants/investment readiness, and pitch decks.' },
      { title: 'Legal & MSME Guidance', detail: 'Entity registration awareness, compliance essentials, and startup ecosystem support.' },
    ],
    outcome: 'Participants gain strategic clarity and practical tools to launch and grow sustainable ventures.',
    targetAudience: 'College students, innovation clubs, aspiring founders, freelancers, and early-stage entrepreneurs.',
    format: 'Interactive bootcamp, hackathon prep track, or semester value-added course.',
    highlights: ['Business Model Canvas labs', 'Live pitch practice & feedback', 'Real startup case studies', 'Mentor guidance'],
  },
  {
    slug: 'creative-thinking-innovation-program',
    categoryId: 'entrepreneurship-innovation',
    name: 'Creative Thinking & Innovation Program',
    shortDesc: 'Encourages out-of-the-box problem solving, design thinking, and creativity.',
    objective:
      'Build creative confidence and introduce structured frameworks for ideation, human-centered design thinking, and rapid prototyping — nurturing both entrepreneurial and intrapreneurial problem solvers.',
    whatYouLearn: [
      'Divergent vs. convergent thinking habits',
      'Brainstorming, SCAMPER & mind-mapping techniques',
      'Design Thinking (Empathize–Define–Ideate–Prototype–Test)',
      'Root-cause analysis (5 Whys & fishbone diagrams)',
      'Evaluating ideas for impact & real-world feasibility',
    ],
    keyModules: [
      { title: 'Design Thinking Framework', detail: 'Hands-on walkthrough of user empathy, pain-point mapping, rapid low-fidelity prototyping, and testing.' },
      { title: 'Brainstorming Techniques', detail: 'Brainwriting, SCAMPER, mind-mapping, and breaking habitual mental blocks.' },
      { title: 'Creative Collaboration', detail: 'Safe team ideation culture, prioritizing concepts, and collaborative problem framing.' },
      { title: 'Case Studies & Idea Pitching', detail: 'Analyzing impactful real-world innovations and pitching mini-project concepts.' },
    ],
    outcome: 'Participants develop confident creative thinking and portfolio-worthy mini-projects for interviews and innovation challenges.',
    targetAudience: 'Students across engineering, arts, science & management, plus corporate innovation teams.',
    format: '1-day creativity workshop or 20–30 hour project-based innovation program.',
    highlights: ['Activity-driven (zero dull lectures)', 'Rapid prototyping sprints', 'Team pitch challenges', 'Portfolio-ready concepts'],
  },

  // Category 5 – Education & Community Empowerment
  {
    slug: 'teacher-trainer-empowerment-program',
    categoryId: 'education-community',
    name: 'Teacher & Trainer Empowerment Program',
    shortDesc: 'Designed for educators to upgrade teaching techniques and digital classroom skills.',
    objective:
      'Strengthen modern pedagogical, facilitation, assessment, and digital-delivery capabilities for 21st-century educators — aligning classroom practice with NEP goals, interactive engagement, and student employability outcomes.',
    whatYouLearn: [
      'Gen-Z learner profiles, attention & NEP outcome alignment',
      'Outcome-based instructional design & 60/90-minute session plans',
      'Experiential activities, role plays & Socratic questioning',
      'Competency rubrics, digital LMS & formative feedback',
      'AI-assisted lesson prep & educator personal branding',
    ],
    keyModules: [
      { title: 'Digital Classroom Tools & LMS', detail: 'Interactive slides, whiteboards, LMS platforms, polls, micro-learning, and responsible AI prep tools.' },
      { title: 'Student Engagement Strategies', detail: 'Case studies, simulations, probing questions, and energizing techniques for large and virtual classrooms.' },
      { title: 'Communication & Presentation Skills', detail: 'Facilitation presence, clarity of delivery, storytelling, and academic personal branding.' },
      { title: 'Assessment & Feedback Techniques', detail: 'Beyond rote exams — skill rubrics, project evaluations, checklists, and constructive mentoring.' },
    ],
    outcome:
      'Teachers gain 21st-century facilitation confidence and technology-enabled skills, driving higher classroom participation and stronger institutional outcomes.',
    targetAudience: 'School teachers, college faculty, department heads, corporate trainers, and academic coordinators.',
    format: '1–2 day Faculty Development Program (FDP) or 20–30 hour certification series (On-campus / Online / Blended).',
    highlights: ['Micro-teaching demos', 'Peer feedback circles', 'Live lesson-planning labs', 'NEP-aligned rubrics'],
  },
  {
    slug: 'youth-empowerment-employability-mission',
    categoryId: 'education-community',
    name: 'Youth Empowerment & Employability Mission',
    shortDesc: 'A large-scale initiative focusing on rural youth skill training and employment readiness.',
    objective:
      'A mission-driven initiative empowering rural, semi-urban, and underserved youth with the digital literacy, communication, career awareness, and self-reliance skills needed to thrive in modern employment and freelancing.',
    whatYouLearn: [
      'Core digital skills & office tools',
      'Communication, confidence & interview readiness',
      'Career awareness & industry opportunity mapping',
      'Freelancing & sustainable online earning pathways',
      'Life skills, discipline & leadership habits',
    ],
    keyModules: [
      { title: 'Digital Skills & Communication', detail: 'Practical computer operations, MS Office, spoken English confidence, and online etiquette.' },
      { title: 'Career Planning & Interview Readiness', detail: 'Understanding job markets, CV fundamentals, and mock interview practice.' },
      { title: 'Freelancing & Online Earning', detail: 'Introductory pathways for remote services, digital gigs, and self-employment.' },
      { title: 'Motivation & Success Habits', detail: 'Self-discipline, teamwork, initiative, community leadership, and growth mindset.' },
    ],
    outcome: 'Transforms youth into confident, self-reliant, employable professionals and community role models.',
    targetAudience: 'Rural and semi-urban youth, NGO/CSR beneficiaries, college cohorts, and community skill groups.',
    format: 'Flexible community camps, CSR-sponsored batches, or institutional outreach programs.',
    highlights: ['Inclusive community-first model', 'Practical activity-led sessions', 'Industry pathway exposure', 'Certificate included'],
  },
  {
    slug: 'women-empowerment-skill-development-program',
    categoryId: 'education-community',
    name: 'Women Empowerment & Skill Development Program',
    shortDesc: 'Exclusive for women — covering self-employment, freelancing, and digital career paths.',
    objective:
      'Foster financial independence, digital fluency, career readiness, and self-belief among women — equipping participants with practical freelancing, digital marketing, e-commerce, workplace, and entrepreneurship pathways.',
    whatYouLearn: [
      'Confidence, communication & presentation presence',
      'Freelancing, remote work & home-based digital careers',
      'Digital marketing, social media & e-commerce basics',
      'Productivity tools & financial independence awareness',
      'Entrepreneurship, MSME basics & personal rights awareness',
    ],
    keyModules: [
      { title: 'Freelancing & Home-Based Career Skills', detail: 'Time management, client communication, accountability, and remote digital work readiness.' },
      { title: 'Digital Marketing & E-Commerce Basics', detail: 'Promoting products online, social media selling, productivity suites, and collaboration tools.' },
      { title: 'Personality Development & Confidence', detail: 'Self-awareness, strengths mapping, assertive communication, and personal goal setting.' },
      { title: 'Entrepreneurship & MSME Guidance', detail: 'Business ideation, financial awareness, safety/legal rights, and opportunities beyond traditional jobs.' },
    ],
    outcome:
      'Women demonstrate stronger communication, digital capability, and career independence — ready for campus placements, remote work, or independent ventures.',
    targetAudience: 'College women cohorts, homemakers, aspiring women entrepreneurs, NGOs, and corporate ERG groups.',
    format: '20 to 40+ hour customizable modules (On-campus / Online Live / Blended).',
    highlights: ['Safe, encouraging learning space', 'Real-life case discussions', 'Practical freelance & MSME roadmaps', 'Progress assessments'],
  },
];

export const C2C_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description: 'Identify the audience, learning needs, and institutional objectives.',
    icon: 'Search',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Build relevant, structured, and outcome-mapped training modules.',
    icon: 'PenTool',
  },
  {
    number: '03',
    title: 'Deliver',
    description: 'Conduct interactive, practical, activity-led training sessions.',
    icon: 'Presentation',
  },
  {
    number: '04',
    title: 'Evaluate',
    description: 'Assess learning progress, participation, and skill readiness.',
    icon: 'ClipboardCheck',
  },
  {
    number: '05',
    title: 'Improve',
    description: 'Use feedback and data to refine and strengthen future outcomes.',
    icon: 'RefreshCw',
  },
];

export const C2C_FORMATS = [
  {
    title: 'On-Campus & Offline',
    description: 'High-energy workshops, seminars, mock drives, and structured campus training delivered right at your institution or office.',
    image: assetUrl('/images/photos/format-oncampus.jpg'),
    alt: 'Corporate trainer delivering an on-campus interactive workshop to college students in a sunlit lecture hall',
    tag: 'In-Person Delivery',
  },
  {
    title: 'Online Learning',
    description: 'Instructor-led virtual sessions featuring interactive breakout discussions, live tool demos, and practical assignments.',
    image: assetUrl('/images/photos/format-online.jpg'),
    alt: 'Learner wearing headphones participating in a live instructor-led online workshop on a laptop',
    tag: 'Virtual Cohorts',
  },
  {
    title: 'Hybrid Programs',
    description: 'A smart blend of flexible online learning and high-impact in-person mentoring for maximum reach and measurable outcomes.',
    image: assetUrl('/images/photos/format-hybrid.jpg'),
    alt: 'Hybrid training session combining in-person team collaboration with a live remote instructor on display',
    tag: 'Blended Model',
  },
];

export const C2C_BENEFITS = [
  {
    title: 'Industry-Relevant Learning',
    description: 'Curriculum built directly around current employer expectations, hiring rubrics, and real business workflows.',
    icon: 'Award',
  },
  {
    title: 'Practical & Interactive',
    description: 'Role plays, mock interviews, live tool demos, group activities, and project sprints instead of passive lectures.',
    icon: 'Zap',
  },
  {
    title: 'Customised Training',
    description: 'Tailored duration, depth, language pacing, and module mixes for schools, colleges, corporates, and communities.',
    icon: 'SlidersHorizontal',
  },
  {
    title: 'Technology-Focused Development',
    description: 'Responsible AI literacy, modern workplace tools, and digital fluency woven seamlessly into every learning track.',
    icon: 'Sparkles',
  },
];

export const getC2CProgramBySlug = (slug) => C2C_PROGRAMS.find((p) => p.slug === slug);
export const getC2CCategoryById = (id) => C2C_CATEGORIES.find((c) => c.id === id);
