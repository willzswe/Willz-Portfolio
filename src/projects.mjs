// Use the redesign date for Collins Plumbing and the portfolio, and repository dates for the other sites.
export const projects = [
  {
    slug: "collins-plumbing",
    title: "Collins Plumbing Services",
    date: "Dec 2026",
    summary: "Quote requests via WhatsApp and email",
    cardDescription: "I built a plumbing website with a quote form that drafts WhatsApp messages.",
    seoDescription: "How Atabisa Williams built a website for Collins Plumbing Services in Kumasi that turns each customer’s job details into a personalised WhatsApp booking request.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    caseStudy: {
      overview: "I built a website for a plumbing team in Old Tafo, Kumasi. Homeowners and businesses can browse six services and see photos of past jobs, from pipe installations to sink fittings.",
      brief: "My client wanted people to find his business online and start a booking directly from the website. He was new to booking software, so I built the process around WhatsApp.",
      problem: "“I need a plumber” could mean a dripping tap or a burst pipe. A WhatsApp link alone would still leave my client asking what happened, where the customer was and how urgently they needed help.",
      process: [
        "I made each service card open the quote form with that service selected. For a leak, the form asks where the customer spotted water and when it started. For a blocked drain, it asks whether water is draining slowly or backing up.",
        "I used JavaScript to turn the customer’s answers into a WhatsApp draft. Each service has its own wording for quotes and callbacks. An emergency quote request includes the question “How soon can a plumber get here, and what is the call-out fee?”"
      ],
      outcome: "Customers can review their message before sending it. My client receives the job details and phone number together, then arranges a visit in the same chat without having to manage a separate booking system."
    },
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
    cardDescription: "I created a photo and film portfolio with a WhatsApp booking form.",
    seoDescription: "How Atabisa Williams brought Kwaku Woods’ photography and films together in one portfolio with personalised WhatsApp booking requests for each type of shoot.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    caseStudy: {
      overview: "I built a website for Kwaku Woods, a photographer and filmmaker in Kumasi. Visitors can browse his work by occasion, watch his films and request a session through WhatsApp.",
      brief: "I noticed Kwaku was sharing photos and films from client shoots on Instagram. I wanted to bring that work together in one portfolio and let visitors start a booking from the gallery that caught their eye.",
      problem: "A student looking for graduation portraits might have to scroll past weddings and birthdays to compare different shoots. Once they find a style they like, Kwaku still needs a date and location to check his availability.",
      process: [
        "I organised the photos into five galleries and gave the nine films their own page. To keep browsing light on mobile, I used WebP previews in the photo grids and loaded each film only when someone pressed play.",
        "I used vanilla JavaScript to carry the gallery choice into the booking form. Selecting “Book a Session” from the graduation gallery prompts visitors for their campus and ceremony time. For weddings, the form asks about the ceremony, reception and any changes of venue."
      ],
      outcome: "The form drafts a personalised WhatsApp message with the session type, preferred date, location and contact details. If a graduate leaves the notes blank, it adds “How long does a graduation session last, and what are your rates?” The visitor can review and send the message, and Kwaku can confirm availability in the same chat."
    },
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
    cardDescription: "I rebuilt my church’s website with service times and YouTube livestreams.",
    seoDescription: "How Atabisa Williams rebuilt his church’s website for True Worshippers A/G in Kumasi, bringing its history, weekly activities and YouTube services together.",
    role: "Lead Frontend Engineer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    caseStudy: {
      overview: "True Worshippers Assemblies of God in Old Tafo-Abono, Kumasi, is my home church. I rebuilt our website to give visitors a feel for the congregation and help members worship with us online.",
      brief: "Our old website felt generic to me. I wanted people to see the faces I see on Sundays, learn how our church began in 1995 and discover what goes on during the week.",
      problem: "A first-time visitor might want to meet our pastors, explore the ministries and find out how to get to church. A member opening the site just as Sunday service begins needs to find the livestream straight away.",
      process: [
        "I built the homepage around photographs of our congregation. I placed “Join Us Sunday” and “Watch Live” side by side so visitors could go straight to the map or the embedded YouTube player.",
        "On the Events page, I added a countdown to Sunday service and put recordings of past programmes below the livestream. I used vanilla JavaScript to load each recording’s player only when someone selects its thumbnail."
      ],
      outcome: "Visitors can trace our history, get to know the church board and check the times for Tuesday Bible studies and Wednesday prayers. Members can watch a live service or catch up on both days of our Youth Ministry Day celebration without leaving the site."
    },
    screenshot: "true-worshippers.webp",
    fullPage: { width: 1883, height: 5937 },
    imageAlt: "True Worshippers A/G homepage with the congregation at worship, a welcome from the pastors, church board portraits and a photo gallery",
    demo: "https://twag.vercel.app/"
  },
  {
    slug: "thrive-ghana",
    title: "Thrive Ghana Foundation",
    date: "Oct 2025",
    summary: "Nonprofit website concept",
    cardDescription: "I built a six-page concept site for an NGO with project updates and event sign-ups.",
    seoDescription: "Explore Atabisa Williams’ six-page concept for a Ghanaian NGO, with project photos, field updates and a prototype for finding and joining upcoming events.",
    role: "Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    caseStudy: {
      overview: "I designed and built Thrive Ghana Foundation as a six-page website concept for a Ghanaian NGO. I used sample projects in education, clean water, healthcare and women’s leadership to show how the foundation could share its work.",
      brief: "I wanted to explore how my work as a developer could help an NGO turn interest into participation. Could someone who cares about clean water see what the foundation had already done and find an upcoming outreach to join?",
      problem: "A photo of a new borehole shows what was built. It leaves a visitor wondering which community it serves, when the work happened and whether there’s still an opportunity to get involved.",
      process: [
        "I gave project updates and upcoming events different layouts in Tailwind CSS. The news story about a borehole in East Gonja leads with the community it serves. Event cards put the date, time and venue alongside the RSVP button.",
        "I reused the same JavaScript filter on two pages. In the gallery, visitors can narrow photos by cause, such as education or clean water. On the Events page, they can choose a type of activity, such as a workshop or an outreach."
      ],
      outcome: "In the prototype, a visitor can browse clean water projects, find the date and venue for the borehole commissioning in Kpana and try the RSVP form. The form shows a sample confirmation without registering anyone for an event."
    },
    screenshot: "thrive-ghana.webp",
    fullPage: { width: 1756, height: 7387 },
    imageAlt: "Thrive Ghana Foundation homepage concept with community programmes, the Kpana clean water project, news and events, and ways to volunteer",
    demo: "https://thrive-ghana-foundation.vercel.app/"
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    date: "Dec 2026",
    summary: "Frontend engineering and graphic design",
    cardDescription: "I designed and built this portfolio with web case studies, a design gallery and a blog.",
    seoDescription: "How Atabisa Williams brought frontend projects, graphic design and a personal blog together in one portfolio with a simple way to start a project enquiry.",
    role: "Designer and Frontend Developer",
    tools: ["HTML5", "JavaScript", "Tailwind CSS", "Vercel"],
    caseStudy: {
      overview: "I wanted one link I could share with someone who needed a website, a campaign poster or both. I designed and built this portfolio to bring my frontend development and graphic design work together.",
      brief: "I wanted potential clients to find examples relevant to their project and get in touch easily. I also wanted a blog where I could share what I was learning along the way.",
      problem: "A client could land on my homepage, see my web projects and never realise I also design posters and brand identities. I needed to show both sides of my work without asking visitors to scroll through one to find the other.",
      process: [
        "I put web projects on the homepage. With Tailwind CSS, I made each screenshot stay beside the case study on larger screens and sit just below the overview on phones.",
        "For graphic design, I built a gallery with category filters and a Playground where visitors can drag the canvas to browse the artwork. I used vanilla JavaScript to let them open any piece for a closer look without losing their place."
      ],
      outcome: "From the homepage, visitors can explore my design work, read how I taught myself to build software while studying Computer Engineering or start a project enquiry. The Hire Me form turns their project details into an email they can review and send."
    },
    screenshot: "portfolio.webp",
    fullPage: { width: 1901, height: 7072 },
    imageAlt: "Atabisa Williams’s portfolio homepage in dark mode, showing featured projects, design work, testimonials and GitHub activity",
    demo: "https://iamwillz.vercel.app/"
  }
];
