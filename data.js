/**
 * Community Leadership & Development Portal
 * Sample Data — Replace with real CMS/API data or a backend integration
 * Structure is designed for future database migration
 */

const DATA = {

  // ─── LEADERS ──────────────────────────────────────────────────────────────
  leaders: [
    {
      id: "l-001",
      name: "Hon.Asse f",
      title: "Member of Parliament",
      category: "mp",
      area: "Zorkor Constituency",
      term: "2026 – Present",
      status: "active",
      bio: "Hon.Asse f has served the constituency since 2021, with a focus on educational infrastructure and rural water access programmes.",
      contact: { email: "mp@atwimakwanwoma.gov.gh", phone: "+233 24 000 0001", office: "Parliament House, Zorkor" },
      projects: ["p-001", "p-003"],
      photo: "assets/images/placeholder-leader.svg"
    },
    {
      id: "l-002",
      name: "Mr. Zorkor naba",
      title: "District Chief Executive",
      category: "dce",
      area: "Atwima Kwanwoma District",
      term: "2026 – Present",
      status: "active",
      bio: "Mr. Zorkor naba oversees district-level development coordination, infrastructure delivery, and community engagement across the district.",
      contact: { email: "dce@atwimakwanwoma.gov.gh", phone: "+233 24 000 0002", office: "District Assembly, Zorkor" },
      projects: ["p-002", "p-004"],
      photo: "assets/images/placeholder-leader.svg"
    },
    {
      id: "l-003",
      name: "Mr. Nyaaba Atanga",
      title: "Assembly Member",
      category: "assembly",
      area: "Zorkor-Balungu Electoral Area",
      term: "2026 – Present",
      status: "active",
      bio: "Mr. Nyaaba Atanga represents the Zorkor-Balungu electoral area, liaising between community needs and district administration.",
      contact: { email: "am.zorkor@atwimakwanwoma.gov.gh", phone: "+233 24 000 0003", office: "Community Centre, Zorkor" },
      projects: ["p-002"],
      photo: "assets/images/placeholder-leader.svg"
    },
    {
      id: "l-004",
      name: "Balungu Naba",
      title: "Chief",
      category: "traditional",
      area: "Nkawie Traditional Area",
      term: "2026 – Present",
      status: "active",
      bio: "Balungu Naba is the paramount chief of the Nkawie Traditional Area, playing a key advisory role in community development.",
      contact: { email: "", phone: "+233 24 000 0004", office: "Nkawie Palace" },
      projects: [],
      photo: "assets/images/placeholder-leader.svg"
    }
  ],

  // ─── LEADER CATEGORIES (for filtering) ───────────────────────────────────
  leaderCategories: [
    { id: "mp",          label: "Members of Parliament"          },
    { id: "dce",         label: "District / Municipal Executives" },
    { id: "assembly",    label: "Assembly Members"               },
    { id: "traditional", label: "Traditional Authorities"        },
    { id: "unit",        label: "Unit Committee Members"         },
    { id: "partner",     label: "Development Partners"           }
  ],

  // ─── PROJECTS ─────────────────────────────────────────────────────────────
  projects: [
    {
      id: "p-001",
      name: "Goo D/A Primary School Block",
      category: "education",
      location: "zorkor, Awaa Road",
      description: "Construction of a 6-unit classroom block to address overcrowding at the Nkawie D/A Primary School, serving over 400 pupils.",
      status: "ongoing",       // "planned" | "ongoing" | "completed"
      progressPercent: 65,
      timeline: { start: "March 2024", end: "December 2024" },
      responsibleLeaders: ["l-001"],
      fundingSource: "Ghana Education Trust Fund (GETFund)",
      updates: [
        { date: "2024-09-01", note: "Foundation and columns completed. Roofing phase begins next week." },
        { date: "2024-06-15", note: "Site clearing and groundbreaking ceremony held." }
      ],
      photos: []
    },
    {
      id: "p-002",
      name: "Zorkor-Goo  Boreholes (Phase 1)",
      category: "water",
      location: "Zorkor-Goo",
      description: "Drilling and equipping of 3 mechanised boreholes to provide potable water to approximately 1,200 households.",
      status: "completed",
      progressPercent: 100,
      timeline: { start: "January 2023", end: "August 2023" },
      responsibleLeaders: ["l-002", "l-003"],
      fundingSource: "District Assembly Common Fund (DACF)",
      updates: [
        { date: "2023-08-20", note: "All 3 boreholes commissioned and handed over to community water board." }
      ],
      photos: []
    },
    {
      id: "p-003",
      name: "Amama–Balungu Road Rehabilitation",
      category: "roads",
      location: "Amama–Balungu",
      description: "Reshaping and regravelling of the 8km Amama–Balungu feeder road to improve all-year accessibility.",
      status: "planned",
      progressPercent: 0,
      timeline: { start: "Q1 2025", end: "Q3 2025" },
      responsibleLeaders: ["l-001"],
      fundingSource: "Department of Feeder Roads",
      updates: [],
      photos: []
    },
    {
      id: "p-004",
      name: "Goo Health Centre Expansion",
      category: "health",
      location: "Goo",
      description: "Extension of the existing Goo Health Centre to include a 20-bed ward and maternal health unit.",
      status: "ongoing",
      progressPercent: 30,
      timeline: { start: "June 2024", end: "June 2025" },
      responsibleLeaders: ["l-002"],
      fundingSource: "Ghana Health Service / District Assembly",
      updates: [
        { date: "2024-08-10", note: "Foundation work completed. Walling in progress." }
      ],
      photos: []
    }
  ],

  // ─── PROJECT CATEGORIES ───────────────────────────────────────────────────
  projectCategories: [
    { id: "education",   label: "Education",       icon: "🏫" },
    { id: "roads",       label: "Roads",            icon: "🛣️"  },
    { id: "health",      label: "Health",           icon: "🏥" },
    { id: "water",       label: "Water & Sanitation", icon: "💧" },
    { id: "agriculture", label: "Agriculture",      icon: "🌾" },
    { id: "energy",      label: "Electricity",      icon: "⚡" },
    { id: "social",      label: "Social Welfare",   icon: "🤝" }
  ],

  // ─── NEWS & ANNOUNCEMENTS ─────────────────────────────────────────────────
  news: [
    {
      id: "n-001",
      title: "District Assembly Budget Meeting — October 2026",
      date: "2026-10-05",
      category: "announcement",
      summary: "The District Assembly will hold its quarterly budget review on 15 October 2026. Community members are invited to attend.",
      body: "The Zorkor community cordially invites all residents and stakeholders to the Q4 2026 Budget Review Meeting scheduled for Tuesday, 15 October 2026, at 10:00 AM at the District Assembly Hall, Nkawie. The agenda will include review of infrastructure expenditure, development fund allocation, and community feedback.",
      author: "District Assembly Communications"
    },
    {
      id: "n-002",
      title: "Three Boreholes Commissioned in Zorkor-Goo",
      date: "2023-08-22",
      category: "project-update",
      summary: "Three mechanised boreholes have been commissioned, bringing clean water to over 1,200 households.",
      body: "In a brief commissioning ceremony on 20 August 2023, three newly drilled mechanised boreholes in the Zorkor-Goo community were officially handed over. The boreholes, funded through the District Assembly Common Fund, will serve an estimated 1,200 households previously reliant on untreated surface water sources.",
      author: "District Information Services"
    }
  ],

  // ─── REPORTS & DOCUMENTS ─────────────────────────────────────────────────
  reports: [
    {
      id: "r-001",
      title: "District Annual Progress Report 2023",
      date: "2024-01-15",
      type: "annual-report",
      description: "Comprehensive overview of development projects, budget utilisation, and service delivery outcomes for the 2023 financial year.",
      fileUrl: "#",
      fileSize: "2.4 MB"
    },
    {
      id: "r-002",
      title: "Q3 2024 Infrastructure Update",
      date: "2024-10-01",
      type: "quarterly-report",
      description: "Status update on all ongoing infrastructure projects as of September 2024.",
      fileUrl: "#",
      fileSize: "890 KB"
    }
  ],

  // ─── COMMUNITY FEEDBACK SUBMISSIONS (admin-managed) ──────────────────────
  // In production: stored in a database, admin-reviewed before display
  feedbackCategories: [
    { id: "infrastructure", label: "Roads & Infrastructure" },
    { id: "water",          label: "Water & Sanitation"     },
    { id: "health",         label: "Health Services"        },
    { id: "education",      label: "Education"              },
    { id: "security",       label: "Security"               },
    { id: "other",          label: "Other"                  }
  ]

};
