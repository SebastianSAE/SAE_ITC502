import { ImageSourcePropType } from 'react-native';

export type JobListing = {
  id: string;
  title: string;
  company: string;
  jobtype: ('On-site' | 'Remote' | 'Hybrid')[];
  location: string;
  state: string;
  salary: string;
  hourlyRate: number;
  category: string[];
  description: string;
  icon: ImageSourcePropType;
};

export const jobs: JobListing[] = [
  {
    id: 'junior-ux-designer-01',
    title: 'UX/UI Designer',
    company: 'PixelCraft Studio',
    jobtype: ['On-site', 'Remote', 'Hybrid'],
    location: 'Perth',
    state: 'Western Australia',
    salary: '$37 an hour',
    hourlyRate: 37,
    category: ['Design', 'Engineering'],
    description: `We are looking for a Junior UX/UI Designer to support our design team in creating intuitive and accessible digital experiences.

Responsibilities:
• Create wireframes and interactive prototypes.
• Assist with user research and usability testing.
• Collaborate with developers and senior designers.
• Help improve existing website and mobile app interfaces.

Requirements:
• Basic knowledge of Figma.
• Understanding of UX/UI design principles.
• A design, IT, or related university background.

Flexible part-time hours and mentorship from experienced designers.`,
    icon: require('../../assets/images/01_company.png'),
  },
  {
    id: 'junior-fullstack-developer-01',
    title: 'Junior Full-Stack Developer',
    company: 'Northstar Digital',
    jobtype: ['Remote'],
    location: 'Perth',
    state: 'Western Australia',
    salary: '$38 an hour',
    hourlyRate: 38,
    category: ['Engineering', 'Development'],
    description: `Northstar Digital is seeking a motivated Junior Full-Stack Developer to assist with web application development.

Responsibilities:
• Develop and maintain frontend features.
• Support backend API development.
• Work with databases and version control.
• Participate in code reviews and team meetings.

Requirements:
• Basic knowledge of JavaScript and React.
• Familiarity with databases and Git.
• Interest in software engineering.

Part-time position with flexible remote working arrangements.`,
    icon: require('../../assets/images/02_company.png'),
  },
  {
    id: 'graduate-mechanical-assistant-01',
    title: 'Mechanical Engineering Assistant',
    company: 'Westline Engineering',
    jobtype: ['On-site', 'Hybrid'],
    location: 'Osborne Park',
    state: 'Western Australia',
    salary: '$34 an hour',
    hourlyRate: 34,
    category: ['Engineering'],
    description: `Westline Engineering is looking for a university student to support its mechanical engineering team.

Responsibilities:
• Assist with engineering drawings and technical documentation.
• Support CAD modelling and design reviews.
• Help prepare engineering reports.
• Assist with testing and basic equipment inspections.

Requirements:
• Currently studying Mechanical Engineering or a related degree.
• Familiarity with AutoCAD, SolidWorks, or similar software.
• Good analytical and communication skills.

Flexible part-time schedule with practical engineering experience.`,
    icon: require('../../assets/images/03_company.png'),
  },
  {
    id: 'junior-data-analyst-01',
    title: 'Junior Data Analyst',
    company: 'Coastal Analytics',
    jobtype: ['Remote'],
    location: 'Melbourne',
    state: 'Victoria',
    salary: '$36 an hour',
    hourlyRate: 36,
    category: ['Data & Analytics', 'Business'],
    description: `Coastal Analytics is looking for a Junior Data Analyst to help transform business data into useful insights.

Responsibilities:
• Clean and organise datasets.
• Create reports and dashboards.
• Assist with data visualisation.
• Identify trends and prepare analytical summaries.

Requirements:
• Basic knowledge of SQL and Excel.
• Familiarity with Power BI or Python is an advantage.
• Currently studying IT, Data Science, Business Analytics, or a related degree.

Part-time remote position with opportunities to develop analytical skills.`,
    icon: require('../../assets/images/04_company.png'),
  },
  {
    id: 'junior-cybersecurity-analyst-01',
    title: 'Cybersecurity Analyst',
    company: 'SecurePath Technologies',
    jobtype: ['Hybrid'],
    location: 'Sydney',
    state: 'New South Wales',
    salary: '$43 an hour',
    hourlyRate: 43,
    category: ['Cybersecurity', 'Data & Analytics'],
    description: `SecurePath Technologies is seeking a Junior Cybersecurity Analyst to support its information security team.

Responsibilities:
• Assist with security monitoring.
• Review system alerts and document incidents.
• Support vulnerability assessments.
• Help maintain security documentation.

Requirements:
• Currently studying Cybersecurity, IT, or Computer Science.
• Basic understanding of networking and operating systems.
• Strong attention to detail and problem-solving skills.

Flexible part-time hours and opportunities to learn from security professionals.`,
    icon: require('../../assets/images/05_company.png'),
  },
  {
    id: 'junior-digital-marketing-01',
    title: 'Digital Marketing Analyst',
    company: 'BrightWave Media',
    jobtype: ['Hybrid', 'Remote'],
    location: 'Brisbane',
    state: 'Queensland',
    salary: '$29 an hour',
    hourlyRate: 29,
    category: ['Marketing', 'Business'],
    description: `BrightWave Media is looking for a Junior Digital Marketing Analyst to support its marketing and strategy team.

Responsibilities:
• Monitor digital campaign performance.
• Prepare marketing reports.
• Analyse website and social media metrics.
• Assist with market research and competitor analysis.

Requirements:
• Currently studying Marketing, Business, Communications, or a related degree.
• Good Excel and analytical skills.
• Familiarity with Google Analytics is an advantage.

Part-time role with flexible hours around university commitments.`,
    icon: require('../../assets/images/06_company.png'),
  },
  {
    id: 'junior-electrical-engineer-01',
    title: 'Electrical Engineering Assistant',
    company: 'GreenGrid Energy',
    jobtype: ['On-site'],
    location: 'Adelaide',
    state: 'South Australia',
    salary: '$38 an hour',
    hourlyRate: 38,
    category: ['Engineering', 'Science'],
    description: `GreenGrid Energy is looking for an engineering student to support renewable energy projects.

Responsibilities:
• Assist with technical calculations and documentation.
• Support electrical design activities.
• Help analyse equipment performance data.
• Assist engineers with project coordination.

Requirements:
• Currently studying Electrical Engineering or a related degree.
• Basic understanding of electrical systems.
• Familiarity with engineering software is an advantage.

Part-time opportunity with exposure to renewable energy projects.`,
    icon: require('../../assets/images/07_company.png'),
  },
  {
    id: 'junior-business-analyst-01',
    title: 'Junior Business Analyst',
    company: 'Summit Consulting',
    jobtype: ['Hybrid'],
    location: 'Canberra',
    state: 'Australian Capital Territory',
    salary: '$48 an hour',
    hourlyRate: 48,
    category: ['Marketing', 'Finance & Accounting', 'Data & Analytics'],
    description: `Summit Consulting is looking for a Junior Business Analyst to assist with business improvement projects.

Responsibilities:
• Gather and document business requirements.
• Prepare reports and process diagrams.
• Assist with stakeholder meetings.
• Analyse workflows and identify improvements.

Requirements:
• Currently studying Business, Engineering, IT, or a related degree.
• Strong communication and analytical skills.
• Familiarity with Excel and process mapping tools.

Flexible part-time arrangements suitable for university students.`,
    icon: require('../../assets/images/08_company.png'),
  },
  {
  id: 'junior-civil-engineer-01',
  title: 'Junior Civil Engineering',
  company: 'Apex Infrastructure',
  jobtype: ['On-site'],
  location: 'Perth',
  state: 'Western Australia',
  salary: '$33 an hour',
  hourlyRate: 33,
  category: ['Engineering', 'Project Management'],
  description: 'Assist civil engineers with infrastructure projects, technical drawings, site documentation and project coordination. Suitable for engineering students with basic knowledge of AutoCAD and an interest in construction and infrastructure.',
  icon: require('../../assets/images/09_company.png'),
},
{
  id: 'junior-graphic-designer-01',
  title: 'Graphic Designer',
  company: 'Creative Edge Studio',
  jobtype: ['Remote', 'Hybrid'],
  location: 'Melbourne',
  state: 'Victoria',
  salary: '$29 an hour',
  hourlyRate: 29,
  category: ['Design', 'Marketing'],
  description: 'Support the creative team by designing digital graphics, social media content and marketing materials. Applicants should have basic experience with Figma, Adobe Illustrator or similar design tools.',
  icon: require('../../assets/images/10_company.png'),
},
{
  id: 'junior-data-engineer-01',
  title: 'Data Engineer',
  company: 'DataBridge Solutions',
  jobtype: ['Remote'],
  location: 'Sydney',
  state: 'New South Wales',
  salary: '$48 an hour',
  hourlyRate: 48,
  category: ['Data & Analytics', 'Development'],
  description: 'Assist with building and maintaining data pipelines, cleaning datasets and preparing information for analytics. Suitable for students with knowledge of Python, SQL and database fundamentals.',
  icon: require('../../assets/images/11_company.png'),
},
{
  id: 'junior-network-security-01',
  title: 'Network Security Assistant',
  company: 'CyberShield Australia',
  jobtype: ['On-site', 'Hybrid'],
  location: 'Brisbane',
  state: 'Queensland',
  salary: '$35 an hour',
  hourlyRate: 35,
  category: ['Cybersecurity', 'Engineering'],
  description: 'Help monitor network activity, document security incidents and support basic vulnerability assessments. Applicants should understand networking fundamentals and have an interest in information security.',
  icon: require('../../assets/images/12_company.png'),
},
{
  id: 'junior-financial-analyst-01',
  title: 'Junior Financial Analyst',
  company: 'Horizon Financial Group',
  jobtype: ['Hybrid', 'Remote'],
  location: 'Adelaide',
  state: 'South Australia',
  salary: '$32 an hour',
  hourlyRate: 32,
  category: ['Finance & Accounting', 'Data & Analytics'],
  description: 'Support financial reporting, budget analysis and spreadsheet preparation. Ideal for business, accounting or finance students with good Excel skills and an interest in financial analysis.',
  icon: require('../../assets/images/13_company.png'),
},
{
  id: 'research-assistant-01',
  title: 'Undergraduate Researcher',
  company: 'Southern Research Institute',
  jobtype: ['On-site'],
  location: 'Canberra',
  state: 'Australian Capital Territory',
  salary: '$31 an hour',
  hourlyRate: 31,
  category: ['Researcher', 'Science'],
  description: 'Assist researchers with literature reviews, data collection, experiment documentation and research reports. Suitable for undergraduate students interested in scientific research and analytical work.',
  icon: require('../../assets/images/14_company.png'),
},

{
  id: 'junior-software-tester-01',
  title: 'Junior Software Tester',
  company: 'QualityFirst Technologies',
  jobtype: ['Remote', 'Hybrid'],
  location: 'Perth',
  state: 'Western Australia',
  salary: '$34 an hour',
  hourlyRate: 34,
  category: ['Development', 'Data & Analytics'],
  description: 'Support software testing activities by identifying bugs, documenting test cases and checking application functionality. Applicants should have basic programming knowledge and an interest in software quality assurance.',
  icon: require('../../assets/images/15_company.png'),
},
{
  id: 'junior-project-coordinator-01',
  title: 'Junior Project Coordinator',
  company: 'BuildRight Consulting',
  jobtype: ['On-site', 'Hybrid'],
  location: 'Hobart',
  state: 'Tasmania',
  salary: '$40 an hour',
  hourlyRate: 40,
  category: ['Project Management', 'Business'],
  description: 'Assist project managers with scheduling, progress tracking, meeting notes and project documentation. Suitable for students with strong organisational and communication skills.',
  icon: require('../../assets/images/16_company.png'),
},
{
  id: 'junior-laboratory-assistant-01',
  title: 'Laboratory Assistant',
  company: 'BioTech Research Labs',
  jobtype: ['On-site'],
  location: 'Melbourne',
  state: 'Victoria',
  salary: '$31 an hour',
  hourlyRate: 31,
  category: ['Science', 'Researcher'],
  description: 'Support laboratory operations by preparing equipment, organising samples and recording experimental results. Suitable for science students with an interest in laboratory procedures and research.',
  icon: require('../../assets/images/17_company.png'),
},
{
  id: 'junior-business-consultant-01',
  title: 'Business Consultant',
  company: 'Elevate Business Advisory',
  jobtype: ['Hybrid', 'Remote'],
  location: 'Brisbane',
  state: 'Queensland',
  salary: '$28 an hour',
  hourlyRate: 28,
  category: ['Business', 'Project Management'],
  description: 'Assist consultants with business research, process analysis, client reports and improvement proposals. Suitable for business, engineering or management students with strong analytical skills.',
  icon: require('../../assets/images/18_company.png'),
},
{
  id: 'junior-marketing-analyst-01',
  title: 'Marketing Analyst',
  company: 'MarketPulse Digital',
  jobtype: ['Remote', 'Hybrid'],
  location: 'Sydney',
  state: 'New South Wales',
  salary: '$31 an hour',
  hourlyRate: 31,
  category: ['Marketing', 'Data & Analytics'],
  description: 'Analyse marketing campaign performance, prepare reports and help identify audience trends. Applicants should have an interest in digital marketing, analytics and tools such as Excel or Google Analytics.',
  icon: require('../../assets/images/19_company.png'),
},
{
  id: 'junior-mechatronics-engineer-01',
  title: 'Mechatronics Engineering Assistant',
  company: 'MotionTech Innovations',
  jobtype: ['On-site'],
  location: 'Perth',
  state: 'Western Australia',
  salary: '$36 an hour',
  hourlyRate: 36,
  category: ['Engineering', 'Development', 'Researcher'],
  description: 'Assist with prototype development, testing electromechanical systems and preparing technical documentation. Suitable for mechatronics, mechanical or electrical engineering students with an interest in automation and robotics.',
  icon: require('../../assets/images/20_company.png'),
},

{
  id: 'junior-software-developer-02',
  title: 'Junior Software Developer',
  company: 'CodeBridge Solutions',
  jobtype: ['Hybrid'],
  location: 'Melbourne',
  state: 'Victoria',
  salary: '$34 an hour',
  hourlyRate: 34,
  category: ['Development', 'Engineering'],
  description: 'Support the development and maintenance of web applications, write and test code, and collaborate with the development team. Suitable for computer science or software engineering students with basic knowledge of JavaScript, Python or similar programming languages.',
  icon: require('../../assets/images/21_company.png'),
},
{
  id: 'junior-civil-engineer-02',
  title: 'Civil Engineering Assistant',
  company: 'Southern Infrastructure Group',
  jobtype: ['On-site', 'Hybrid'],
  location: 'Hobart',
  state: 'Tasmania',
  salary: '$32 an hour',
  hourlyRate: 32,
  category: ['Engineering', 'Researcher'],
  description: 'Assist engineers with infrastructure projects, site inspections, technical drawings and project documentation. Suitable for civil engineering students interested in construction, transport infrastructure and structural design.',
  icon: require('../../assets/images/22_company.png'),
},
{
  id: 'junior-data-analyst-02',
  title: 'Junior Data Analyst',
  company: 'InsightValue Analytics',
  jobtype: ['Remote', 'Hybrid'],
  location: 'Brisbane',
  state: 'Queensland',
  salary: '$33 an hour',
  hourlyRate: 33,
  category: ['Data & Analytics', 'Business'],
  description: 'Collect, organise and analyse business data to identify trends and prepare reports. Applicants should have an interest in data visualisation, Excel and tools such as Power BI or SQL. Suitable for business, IT or data analytics students.',
  icon: require('../../assets/images/23_company.png'),
},
{
  id: 'junior-environmental-engineer-02',
  title: 'Environmental Engineering Assistant',
  company: 'TasBlue Consulting',
  jobtype: ['On-site'],
  location: 'Launceston',
  state: 'Tasmania',
  salary: '$30 an hour',
  hourlyRate: 30,
  category: ['Engineering', 'Science', 'Researcher'],
  description: 'Assist with environmental assessments, field data collection and sustainability reports. Suitable for environmental engineering or science students interested in water management, environmental monitoring and sustainable development.',
  icon: require('../../assets/images/24_company.png'),
},
{
  id: 'junior-ux-designer-02',
  title: 'Junior UX/UI Designer',
  company: 'Final Form Studio',
  jobtype: ['Remote', 'Hybrid'],
  location: 'Adelaide',
  state: 'South Australia',
  salary: '$32 an hour',
  hourlyRate: 32,
  category: ['Design', 'Development'],
  description: 'Help design user-friendly digital experiences, create wireframes and prototypes, and collaborate with developers to improve interfaces. Suitable for design or IT students familiar with Figma and interested in user experience.',
  icon: require('../../assets/images/25_company.png'),
},
];
