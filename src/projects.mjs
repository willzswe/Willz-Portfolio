// Use the redesign date for Collins Plumbing and the portfolio, and repository dates for the other sites.
export const projects = [
  {
    slug: "collins-plumbing",
    title: "Collins Plumbing Services",
    date: "Dec 2026",
    summary: "Quote requests via WhatsApp and email",
    seoDescription: "Atabisa Williams redesigned the Collins Plumbing Services website in Kumasi, Ghana, with a project gallery and quote requests via WhatsApp and email.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    description: [
      "I redesigned the website for Collins Plumbing Services in Old Tafo, Kumasi. Customers planning a job can browse the team’s work and request a quote. For urgent repairs, I added a dedicated section where visitors can call the 24-hour emergency line with one tap.",
      "I built the quote form to remember which service a visitor selected. For a leak, it asks where they spotted water and when it started. For a blocked drain, it asks which drain is affected and whether water is backing up. Visitors can preview the message before sending it by WhatsApp or email.",
      "I used Tailwind CSS and vanilla JavaScript to build the responsive layout and photo gallery. The gallery loads small WebP thumbnails first and opens a larger photo when a visitor selects one."
    ],
    screenshot: "collins-plumbing.webp",
    fullPage: { width: 1543, height: 7712 },
    imageAlt: "Collins Plumbing Services homepage with a quote request, plumbing services, recent work and a callback form",
    demo: "https://collins-plumbing-services.vercel.app/"
  },
  {
    slug: "kwaku-woods-photography",
    title: "Kwaku Woods Photography",
    date: "Dec 2026",
    summary: "Photography portfolio and session enquiries",
    seoDescription: "Atabisa Williams built an 11-page website for Kwaku Woods Photography in Kumasi, Ghana, with photo galleries, films and WhatsApp booking enquiries.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    description: [
      "I built a portfolio for Kwaku Woods Photography, a portrait and event studio in Kumasi, Ghana. Visitors can explore a wedding gallery, watch a film or browse graduation portraits, then start a booking enquiry from the session that caught their eye.",
      "I used Vite, Tailwind CSS and vanilla JavaScript to generate 11 static pages. The galleries load lightweight previews and let visitors swipe through photos or zoom in for a closer look. Films load on demand.",
      "The booking form carries the selected session into a WhatsApp draft with the visitor’s preferred date and location. They can review the message before sending it to the studio to confirm availability."
    ],
    screenshot: "kwaku-woods-photography.webp",
    fullPage: { width: 1557, height: 5192 },
    imageAlt: "Kwaku Woods Photography homepage with a studio portrait, six portfolio galleries, films and booking questions",
    demo: "https://kwaku-woods-photography.vercel.app/"
  },
  {
    slug: "true-worshippers",
    title: "True Worshippers A/G",
    date: "July 2026",
    summary: "Church website and livestream platform",
    seoDescription: "How Atabisa Williams built a church website for True Worshippers A/G in Ghana with live services, a sermon archive and a ministry directory.",
    role: "Lead Frontend Engineer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    description: [
      "I built the website for True Worshippers Assemblies of God in Old Tafo-Abono, Ghana. The church needed a place where members could join a service from abroad and catch up on sermons during the week.",
      "The homepage counts down to the next service and embeds the YouTube livestream. Members can browse past sermons, listen to Spotify devotions and explore a directory of over 17 ministries. The giving page pairs a contribution calculator with Mobile Money and bank transfer instructions."
    ],
    imageAlt: "Church homepage, sermon, ministry and photo gallery layouts",
    demo: "https://twag.vercel.app/"
  },
  {
    slug: "thrive-ghana",
    title: "Thrive Ghana Foundation",
    date: "Oct 2025",
    summary: "Nonprofit website concept",
    seoDescription: "Explore the six-page website concept Atabisa Williams designed for Thrive Ghana Foundation, with event listings, community news and a photo gallery.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    description: [
      "I designed and developed a six-page concept website for a Ghanaian nonprofit working in education and community development. Visitors can find upcoming events, read news and see how the foundation works with local communities.",
      "I used a shared set of styles and components across the six pages. The homepage features an interactive slider, the navigation folds into a drawer on phones and the gallery includes category filters and a full-screen photo viewer."
    ],
    imageAlt: "Thrive Ghana Foundation homepage, program highlights and leadership team",
    demo: "https://thrive-ghana-foundation.vercel.app/"
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    date: "Dec 2026",
    summary: "Frontend engineering and graphic design",
    seoDescription: "How Atabisa Williams built a portfolio with Tailwind CSS and vanilla JavaScript to showcase web projects, graphic design and GitHub activity.",
    role: "Designer and Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    description: [
      "I wanted visitors to see both sides of my work. I put web projects on the homepage and gave graphic design its own gallery, where visitors can filter by category and open each case study to see the brief and finished artwork.",
      "I built the site with Tailwind CSS and vanilla JavaScript. The project pages and blog share templates, so I can add new work in one place. On phones, the GitHub calendar fits a full year on screen, with buttons for exploring one day at a time."
    ],
    screenshot: "portfolio.jpg",
    imageAlt: "Portfolio homepage with my portrait, introduction and Hire Me button",
    demo: "https://iamwillz.vercel.app/"
  }
];
