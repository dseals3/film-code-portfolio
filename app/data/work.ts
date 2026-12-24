import type { Project } from "./types";
export const work: Project[] = [
  {
    slug: "for-those-who-feel-like-giving-up",
    title: "for those who feel like giving up...",
    type: "Youtube",
    year: "2025",
    description: "After taking a gap year to pursue my life's goal of becoming a youtuber and not seeing any progress, I share the 3 most important lessons I'd learned in that gap year.",
    previewFormat: "mp4",
    fullVideo: "https://www.youtube.com/embed/h6nf7L9Wvp0",
    authorship: "Created Entirely by Damian Seals",
    roles: ["Writer", "Director", "Director of Photography", "Gaffer", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "Sony ZV-E1", "DJI Mini 3 Pro", "Custom Drop Rig", "Lights", "Stands", "Hazer", "Davinci Resolve",]
    },
    btsCount: 2,
    featured: true
  },
  {
    slug: "vcreversal",
    title: "VCReversal",
    type: "Narrative",
    year: "2026",
    description: "Reeling after the death of his grandfather, a young man struggles in his grief until he finds a mysterious VHS tape in his grandfather's attic.\n\nCurrently in it's festival run, VCReversal is my directorial debut and is not currently allowed to be posted online. Below are the festivals it has screened at so far:\n\n- The New York Science Fiction and Horror Film Festival\n- Short Cuts Indie Film Festival",
    fullVideo: "",
    roles: ["Writer", "Director", "Director of Photography", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "Lights", "Stands", "Davinci Resolve",]
    },
    btsCount: 10,
    featured: false
  },
  {
    slug: "i-need-a-hero",
    title: "I Need a Hero: Life. Pass it on.",
    type: "Commercial",
    year: "2026",
    description: "Set within a hospital, LiveOnNY's public service campaign centers on a patient in need of a life-saving organ, as family members and loved ones deliver a somber and deeply moving rendition of the 1980s hit song, “Holding Out for a Hero,” by Bonnie Tyler. LiveOnNY.org",
    previewFormat: "mp4",
    fullVideo: "https://www.youtube.com/embed/tNKRdvi7OiI",
    roles: ["Grip"],
    meta: {
      tools: ["Lights", "C-Stands"]
    },
    btsCount: 4,
    featured: true
  },
  {
    slug: "kpreme-pink-lemonade",
    title: "Kpreme - Pink Lemonade [Official Music Video]",
    type: "Music Video",
    year: "2026",
    description: "Official Music Video for Pink Lemonade performed by Kpreme",
    previewFormat: "mp4",
    fullVideo: "https://www.youtube.com/embed/IjDnBJbnPTM",
    roles: ["1st Assistant Camera"],
    meta: {
      tools: ["Blackmagic Pocket 6k Pro", "Plexiglass Platform"]
    },
    btsCount: 6,
    featured: true
  },
  {
    slug: "dear-david",
    title: "Dear David | Knoxville 7 Day Shootout Film Competition",
    type: "Narrative",
    year: "2025",
    description: "Months after the death of his wife, David prepares to move on. But when a discovery among her belongings reveals an unexpected chapter of her past, he is forced to confront the complicated legacy she left behind.\n\nCreated as part of the Knoxville 7-Day Shootout film challenge, this character-driven drama explores grief, memory, and the search for closure.\n\nThe film was recognized with nominations across multiple categories, including Best Film, Directing, Cinematography, Writing, Sound Design, Use of Music, and Best Actor in a Leading Role. It also earned 3rd Place in the Audience Favorite category, while its director received the Emerging Filmmaker Award.",
    previewFormat: "mp4",
    fullVideo: "https://www.youtube.com/embed/XZF__F6svTU",
    roles: ["Director of Photography", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "Sony FX30", "Amaran 300c", "C-Stand", "Davinci Resolve"]
    },
    btsCount: 3,
    featured: true
  },
  {
    slug: "portfolio-site",
    title: "This Website",
    type: "Software",
    year: "2026",
    description: "A custom-built portfolio created to showcase my work in filmmaking and software engineering in a single cohesive experience. Rather than using a template or a website builder, I designed and developed the site from scratch using modern web technologies, allowing complete control over presentation, performance, and functionality.",
    previewFormat: "mp4",
    fullVideo: "",
    authorship: "Created Entirely by Damian Seals",
    roles: ["Designer", "Developer", "Site Owner"],
    meta: {
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"]
    },
    btsCount: 0,
    contributions: "Designed the site's visual identity and user experience, developed the frontend using Next.js, TypeScript, and Tailwind CSS, implemented responsive layouts and reusable components, integrated video and image galleries, and deployed the application to production on a custom domain using Vercel.",
    challenges: [
      {
        title: "Designing a flexible project system",
        subtitle: "Supporting both film and software projects in a single reusable template.",
        solution: "This portfolio contains both film and software projects, each requiring different information and presentation styles. The challenge was supporting both project types while keeping a single reusable project page template and avoiding duplicating page logic .\n\nI solved this using conditional rendering and project-specific metadata, allowing the same page architecture to adapt to different content formats such as video previews, tech stacks, and project roles."
      },
      {
        title: "Video Preview Performance and Autoplay Behavior",
        subtitle: "Making video previews feel instant without hurting performance.",
        solution: "Browser autoplay rules, preload behavior, and network caching created inconsistent loading behavior across local and production environments, especially with multiple embedded videos.\n\nI optimized this using muted autoplay, preload=\"metadata\", and lightweight preview encodes."
      },
      {
        title: "Dynamic Routing + Content Architecture",
        subtitle: "Creating scalable project pages using slugs.",
        solution: "I implemented dynamic routes using Next.js App Router and structured project data so pages are generated from a single source of truth.\n\nThis made it easy to add new projects without touching page logic."
      }
    ],
    devHighlights: [
      {
        title: "Unified Project Data",
        description:
          "Centralized project information into a shared data structure, making it easy to add new projects and maintain consistent layouts throughout the site.",
        code: `{
    slug: "website",
    title: "Portfolio Website",
    meta: {
        tech: ["Next.js", "TypeScript", "Tailwind CSS"]
    }
}`
      },
      {
        title: "Flexible Project Templates",
        description:
          "Used conditional rendering and project-specific metadata to support both film and software projects within a single page architecture. Conditional rendering and project-specific metadata allow the same template to adapt to different content requirements without duplicating page logic.",
        code: `{project.fullVideo ? (
    <VideoPlayer />
) : (
    <ImageViewer />
)}`
      },
      {
        title: "Reusable Components",
        description:
          "Extracted repeated UI patterns into reusable components, reducing duplication and improving maintainability. This made it easier to expand the site while maintaining a unified design system.",
        code: `<ProjectMeta meta={project.meta} />`
      }
    ],
    learnings: "Building and maintaining the site provided experience across the entire application lifecycle, from architecture and frontend development to deployment, troubleshooting, and ongoing maintenance. The project strengthened my understanding of Next.js, TypeScript, Git workflows, DNS configuration, performance optimization, and production hosting environments.",
    featured: true
  },
  {
    slug: "an-active-day-in-my-life-earthrunners",
    title: "An Active Day in My Life (Sposored by EarthRunners)",
    type: "Vertical",
    year: "2026",
    description: "",
    fullVideo: "https://www.youtube.com/embed/zf_1x_PCJbM",
    authorship: "Created Entirely by Damian Seals",
    roles: ["Writer", "Director", "Director of Photography", "Gaffer", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "GoPro", "Lights", "C-Stand", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "job-listing",
    title: "Job Listing",
    type: "Youtube",
    year: "2024",
    description: "Over the next few weeks, Noelle is writing what might be the most vile pack of Cards Against Humanity in history. Limited packs come with an actual lock of her actual hair—and a lot more.",
    previewFormat: "webp",
    fullVideo: "https://www.youtube.com/embed/5JPtILl2yFI",
    authorship: "",
    roles: ["Actor", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "C-Stand", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "lets-talk-bap",
    title: "Lets talk *bap*",
    type: "Youtube",
    year: "2022",
    description: "Q & A with Nick and Noelle!\n\nOur first Youtube video! Woohoo!!",
    previewFormat: "webp",
    fullVideo: "https://www.youtube.com/embed/Xmqcgzi1Kpo",
    authorship: "A One-Man Production by Damian Seals",
    roles: ["Director of Photography", "Gaffer", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "Lights", "C-Stand", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "charger-chums",
    title: "Charger Chums",
    type: "Commercial",
    year: "2026",
    description: "Keep the fun charged with Charger Chums! Just plop your phone in the pocket, plug in the Charger Chum, and watch the power come!",
    previewFormat: "webp",
    fullVideo: "https://www.youtube.com/embed/u68MVcpBXbs",
    authorship: "",
    roles: ["2nd AC"],
    meta: {
      tools: ["Blackmagic Pocket 6k Pro", "Lights", "Stands", "iPhone 12"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "metaverse-anomaly",
    title: "The Metaverse Anomaly",
    type: "Narrative",
    year: "2025",
    description: "A livestreamer bonds with a stranger in virtual reality, unaware as a catastrophic anomaly unfolds in the real world.",
    previewFormat: "webp",
    fullVideo: "https://www.youtube.com/embed/BfTa1lwJuik",
    authorship: "",
    roles: ["Production Assistant"],
    meta: {
      tools: ["Blackmagic Pocket 6k Pro", "Lights", "Drill"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "korby-lenker-meet-me-at-the-end-of-the-world",
    title: "Korby Lenker - Meet Me at the End of the World (Official Video)",
    type: "Music Video",
    year: "2025",
    description: "",
    fullVideo: "https://www.youtube.com/embed/6Bl8qU100ao",
    authorship: "",
    roles: ["Production Assistant", "Background - Recruit"],
    meta: {
      tools: []
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "gatlinburg-find",
    title: "I found this in Gatlinburg, TN and Climbed to see what it was🤔",
    type: "Vertical",
    year: "2023",
    description: "I'm very familiar with the Great Smoky Mountains, Gatlinburg, and Pigeon Forge being a Tennessee native, but climbing up the side of a mountain as high as this just to check something out is not something I do terribly often.\n\nAlso, my thoughts and prayers go out to those families who lost loved ones, were injured, went homeless, or struggled at all as a result of the 2016 fires. They started on the Chimney Tops Trail and expanded into the Great Smoky Mountains National Park, Gatlinburg, Pigeon Forge, all within Sevier County, places I am very familiar with.\n\nLuckily from what I can see, most everyone has recovered from the fires, yet I am sure everyone involved still has a scar to prove it happened, whether that scar is physical, emotional, or financial.",
    fullVideo: "https://www.youtube.com/embed/pSHNgu5vHhk",
    authorship: "Produced and Edited by Damian Seals",
    roles: ["Writer", "Director", "Director of Photography", "Editor", "Colorist"],
    meta: {
      tools: ["iPhone 12", "Rode VideoMic NTG", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "canada-wildfires",
    title: "Canada is on 🔥FIRE🔥 Right Now",
    type: "Vertical",
    year: "2023",
    description: "My heart goes out to all those affected by these awful fires, my family is unfortunately among them",
    fullVideo: "https://www.youtube.com/embed/7V7NQ318aYc",
    authorship: "Produced and Edited by Damian Seals",
    roles: ["Writer", "Director", "Editor", "Colorist"],
    meta: {
      tools: ["Rode VideoMic NTG", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "passionate-about-my-earthrunners",
    title: "If there's one thing I'm passionate about, it's my #earthrunners",
    type: "Vertical",
    year: "2023",
    description: "Created for a 7-Day Reel Competition in hopes of winning an FX30. The prompt was to 'Make a reel about something you're passionate about', and while I did not win, I did tag Earth Runners, a sandal company, and secure a working relationship that got me a free pair of sandals and later a sponsorship with them.",
    fullVideo: "https://www.youtube.com/embed/xQayRXSnokk",
    authorship: "Produced and Edited by Damian Seals",
    roles: ["Writer", "Director", "Director of Photography", "Actor", "Editor", "VFX Artist", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "GoPro", "Lights", "C-Stand", "Rode VideoMic NTG", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
  {
    slug: "broden-baby-shower",
    title: "Broden's Baby Shower",
    type: "Event",
    year: "2025",
    description: "Addressed to the baby-to-come, join the Mother, Father & many family & friends as they celebrate the excitement of their new family member!\n\nCreated at the request of my cousin Ellie (the mother), I wanted a fun & interesting way to document her baby shower, which lead me to this time-capsule idea for her future son. Some day I knew that baby would grow up to really appreciate seeing his loved ones shortly before his birth and reminisce on times he'd spent with each family member that was there, which means a lot to me.",
    fullVideo: "https://www.youtube.com/embed/bHpzEs9Fm88",
    authorship: "Created Entirely by Damian Seals",
    roles: ["Writer", "Director", "Director of Photography", "Gaffer", "Actor", "Editor", "Colorist"],
    meta: {
      tools: ["Sony a7iv", "Lights", "Rode VideoMic NTG", "Davinci Resolve"]
    },
    btsCount: 0,
    featured: false
  },
];