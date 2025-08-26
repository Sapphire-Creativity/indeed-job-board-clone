// data.js — Indeed-style job listings mock

export const jobs = [
  {
    id: "abc123",
    title: "Account Executive – Upper Mid Market",
    company: "Pixel Corp",
    location: "New York, NY",
    pub_date: "2025-08-18",
    is_new_job: true,
    is_urgently_hiring: false,
    job_types: ["Full-time"],
    salary: {
      min: 110000,
      max: 130000,
      text: "$110,000 - $130,000 a year",
      type: "yearly",
    },
    description: `
      Pixel Corp is looking for an experienced Account Executive to drive
      growth in our enterprise business. Responsibilities include prospecting,
      closing deals, and managing long-term client relationships. 

      **Responsibilities:**
      - Develop and manage pipeline of enterprise clients
      - Negotiate contracts and close deals
      - Collaborate with product and marketing teams

      **Qualifications:**
      - 3+ years in SaaS or B2B sales
      - Excellent communication and negotiation skills
      - Track record of exceeding sales targets
    `,
    attributes: {
      benefits: [
        "Health insurance",
        "401(k)",
        "Paid time off",
        "Parental leave",
      ],
    },
    url: "https://www.indeed.com/viewjob?jk=abc123",
  },
  {
    id: "def456",
    title: "Senior Software Engineer",
    company: "TechSoft Ltd",
    location: "Seattle, WA",
    pub_date: "2025-08-15",
    is_new_job: false,
    is_urgently_hiring: true,
    job_types: ["Full-time", "Remote"],
    salary: {
      min: 140000,
      max: 170000,
      text: "$140,000 - $170,000 a year",
      type: "yearly",
    },
    description: `
      As a Senior Software Engineer at TechSoft, you will work on highly
      scalable distributed systems that power our core products. 

      **Responsibilities:**
      - Design and implement backend services using Node.js and Go
      - Mentor junior engineers and contribute to code reviews
      - Collaborate with cross-functional teams (Product, Design, DevOps)

      **Qualifications:**
      - 5+ years professional software development experience
      - Strong background in backend development and cloud architecture
      - Experience with AWS, Kubernetes, and microservices
    `,
    attributes: {
      benefits: ["Stock options", "Flexible hours", "Health insurance"],
    },
    url: "https://www.indeed.com/viewjob?jk=def456",
  },
  {
    id: "ghi789",
    title: "UI/UX Designer (Contract)",
    company: "Creative Studio",
    location: "San Francisco, CA",
    pub_date: "2025-08-17",
    is_new_job: true,
    is_urgently_hiring: false,
    job_types: ["Contract"],
    salary: {
      min: 60,
      max: 80,
      text: "$60 - $80 an hour",
      type: "hourly",
    },
    description: `
      Creative Studio is seeking a contract UI/UX Designer to help us build
      intuitive user experiences for our mobile and web apps.

      **Responsibilities:**
      - Design wireframes, prototypes, and high-fidelity UI
      - Conduct user research and usability testing
      - Collaborate with product managers and engineers

      **Qualifications:**
      - 3+ years experience in UI/UX design
      - Proficient in Figma and Adobe XD
      - Strong portfolio of design work
    `,
    attributes: {
      benefits: ["Remote option", "Flexible contract"],
    },
    url: "https://www.indeed.com/viewjob?jk=ghi789",
  },
  {
    id: "jkl012",
    title: "Marketing Specialist",
    company: "GrowthHub",
    location: "Austin, TX",
    pub_date: "2025-08-10",
    is_new_job: false,
    is_urgently_hiring: false,
    job_types: ["Full-time"],
    salary: {
      min: 50000,
      max: 70000,
      text: "$50,000 - $70,000 a year",
      type: "yearly",
    },
    description: `
      We are hiring a Marketing Specialist to develop and execute strategies
      that increase brand awareness and drive growth.

      **Responsibilities:**
      - Manage campaigns across SEO, email, and social media
      - Analyze campaign performance and report insights
      - Support events and product launches

      **Qualifications:**
      - Bachelor's degree in Marketing or related field
      - 2+ years experience in digital marketing
      - Familiarity with Google Ads and Analytics
    `,
    attributes: {
      benefits: ["401(k)", "Health insurance", "Professional development"],
    },
    url: "https://www.indeed.com/viewjob?jk=jkl012",
  },
];
