import { homeProjects } from './projects.js';

// ==================================================
// DETAILED PROJECT INFORMATION
// ==================================================

const projectDetails = {
    // ================================================
    // MISSION 01 — MOSAIC SPACES
    // ================================================

    "project-001": {
        missionTitle: "THE ART OF ELEGANCE",

        role: "Frontend Developer & UI/UX Designer",

        projectType: "Creative Website",

        industry: "Architecture & Interior Design",

        overview:
            "Mosaic Spaces is a premium interior design studio website designed to reflect sophistication, elegance, and architectural creativity. The project combines modern frontend engineering with thoughtful UI/UX design to create an immersive digital platform that showcases interior spaces and design expertise.",

        objective:
            "To transform an interior design studio's visual identity into a premium digital experience that communicates creativity, luxury, professionalism, and attention to detail.",

        challenge:
            "Creating a visually rich website that balances architectural imagery, elegant typography, interactive animations, responsive layouts, and performance without compromising usability.",

        solution:
            "A design-driven frontend experience combining minimalist layouts, sophisticated visual hierarchy, cinematic transitions, reusable components, and responsive design principles.",

        features: [
            {
                id: 1,
                title: "Premium Visual Identity",
                description:
                    "A sophisticated minimalist design language reflecting luxury interior spaces and architectural elegance.",
            },
            {
                id: 2,
                title: "Immersive Project Showcases",
                description:
                    "Visually engaging presentations designed to highlight interior design projects and creative concepts.",
            },
            {
                id: 3,
                title: "Cinematic Animations",
                description:
                    "GSAP-powered animations and scroll-driven transitions that enhance the visual storytelling experience.",
            },
            {
                id: 4,
                title: "Interactive 3D Experiences",
                description:
                    "Three.js-powered visual experiences designed to add depth and interactivity to the website.",
            },
            {
                id: 5,
                title: "Responsive Design",
                description:
                    "Adaptive layouts designed to deliver consistent experiences across desktop, tablet, and mobile devices.",
            },
            {
                id: 6,
                title: "Intuitive Navigation",
                description:
                    "A carefully structured navigation experience that allows visitors to explore the studio and its work effortlessly.",
            },
        ],

        technicalStack: {
            frontend: [
                "React.js",
                "TypeScript",
                "Vite",
            ],

            styling: [
                "Tailwind CSS",
                "CSS3",
                "Responsive Design",
            ],

            animation: [
                "GSAP",
                "ScrollTrigger",
                "Three.js",
            ],

            design: [
                "UI/UX Design",
                "Visual Design",
                "Interaction Design",
            ],

            deployment: [
                "Cloudflare Workers",
            ],
        },

        highlights: [
            "Premium minimalist aesthetics",
            "Architecture-inspired visual storytelling",
            "Responsive frontend architecture",
            "Scroll-driven animations",
            "Interactive digital experiences",
            "Elegant typography and visual hierarchy",
            "Reusable component architecture",
        ],

        designPhilosophy:
            "Luxury does not require complexity. Every visual element, interaction, and transition should communicate elegance with purpose.",

        outcome:
            "A deployed creative website that brings together interior design aesthetics, modern frontend technologies, and immersive digital storytelling.",

        theme: "Architectural Elegance",

        quote:
            "Design is not just what you see. It's what you experience.",
    },

    // ================================================
    // MISSION 02 — RONIN
    // ================================================

    "project-002": {
        missionTitle: "THE WAY OF THE WARRIOR",

        role: "Creative Frontend Developer",

        projectType: "Immersive 3D Website",

        industry: "Creative Development & Digital Experiences",

        overview:
            "RŌNIN — The Way of the Samurai is a cinematic Japanese-inspired web experience that explores the intersection of traditional samurai culture and modern creative development. The project focuses on immersive storytelling through interactive 3D environments, dramatic typography, cinematic transitions, and scroll-driven animations.",

        objective:
            "To create an Awwwards-inspired digital experience that pushes the boundaries of traditional frontend development through interactive storytelling, cinematic visuals, and real-time 3D technology.",

        challenge:
            "Combining real-time 3D rendering, complex scroll-driven animations, cinematic storytelling, and responsive frontend layouts while maintaining a cohesive visual identity and an engaging user experience.",

        solution:
            "An immersive frontend architecture built around Three.js environments, GSAP animation sequences, modern React components, Japanese-inspired art direction, and carefully structured visual storytelling.",

        features: [
            {
                id: 1,
                title: "Immersive 3D Environments",
                description:
                    "Three.js-powered scenes designed to bring the atmosphere of Japanese samurai culture into an interactive digital world.",
            },
            {
                id: 2,
                title: "Cinematic Storytelling",
                description:
                    "A narrative-driven digital experience combining dramatic visuals, typography, and carefully crafted transitions.",
            },
            {
                id: 3,
                title: "Scroll-Driven Animations",
                description:
                    "GSAP ScrollTrigger animations that synchronize visual storytelling and scene transitions with user scrolling.",
            },
            {
                id: 4,
                title: "Japanese-Inspired Art Direction",
                description:
                    "A distinctive visual language inspired by samurai culture, traditional Japanese aesthetics, and cinematic composition.",
            },
            {
                id: 5,
                title: "Interactive Experiences",
                description:
                    "Dynamic interactions that encourage visitors to explore and engage with the digital environment.",
            },
            {
                id: 6,
                title: "Responsive Creative Development",
                description:
                    "Adaptive frontend experiences designed to preserve visual identity and usability across screen sizes.",
            },
        ],

        technicalStack: {
            frontend: [
                "React.js",
                "TypeScript",
                "Vite",
            ],

            styling: [
                "Tailwind CSS",
                "CSS3",
            ],

            threeD: [
                "Three.js",
                "WebGL",
                "3D Environments",
            ],

            animation: [
                "GSAP",
                "ScrollTrigger",
                "Scroll-Driven Animations",
            ],

            design: [
                "Creative Web Design",
                "Interaction Design",
                "Cinematic Art Direction",
            ],

            deployment: [
                "Cloudflare Workers",
            ],
        },

        highlights: [
            "Real-time 3D visual experiences",
            "Japanese samurai-inspired aesthetics",
            "Cinematic digital storytelling",
            "Advanced scroll-based animations",
            "Interactive frontend development",
            "Awwwards-inspired design direction",
            "Modern creative web architecture",
        ],

        designPhilosophy:
            "Inspired by the discipline, precision, and mastery of the samurai, every animation and interaction is designed with intention.",

        outcome:
            "A deployed experimental web experience that demonstrates creative frontend engineering, interactive 3D development, cinematic art direction, and animation-driven storytelling.",

        theme: "Crimson Samurai",

        quote:
            "The code is my craft. Creativity is my discipline.",
    },

    // ================================================
    // MISSION 03 — CLIPSQUAD
    // ================================================

    "project-003": {
        missionTitle: "THE GAMING REVOLUTION",

        scene: "Neon nights. Live conversations. Find your squad.",

        role: "Full Stack Developer & UI/UX Designer",

        projectType: "Full Stack Web Application",

        industry: "Gaming & Social Networking",

        overview:
            "ClipSquad is a full-stack social networking platform designed specifically for gamers. It brings together social media, Reddit-inspired community discussions, Discord-inspired communication, gaming content sharing, and multiplayer community engagement within a unified digital ecosystem.",

        objective:
            "To create a dedicated social platform where gamers can discover communities, connect with friends, find teammates, communicate, share gameplay moments, and build meaningful gaming relationships.",

        problem:
            "Gamers frequently rely on multiple platforms for community discussions, personal messaging, voice communication, content sharing, and discovering teammates. This creates a fragmented social gaming experience.",

        challenge:
            "Designing and engineering a unified gaming social platform that combines community-driven discussions, social interactions, content sharing, chatting, and voice communication while maintaining an intuitive user experience.",

        solution:
            "An integrated full-stack gaming platform designed around community engagement, social networking, real-time communication, and gaming-focused content discovery.",

        inspirations: [
            {
                name: "Reddit",
                concept:
                    "Community-driven discussions, topic-based groups, and social content discovery.",
            },
            {
                name: "Discord",
                concept:
                    "Gaming communities, real-time conversations, group interactions, and voice communication.",
            },
            {
                name: "Social Media Platforms",
                concept:
                    "User profiles, friend connections, social feeds, posts, and gaming content sharing.",
            },
        ],

        features: [
            {
                id: 1,
                title: "Gaming Social Network",
                description:
                    "A dedicated social environment where gamers can discover other players, make connections, and engage with gaming communities.",
            },
            {
                id: 2,
                title: "Reddit-Inspired Communities",
                description:
                    "Community-based spaces where users can participate in gaming discussions, discover relevant content, and interact around shared interests.",
            },
            {
                id: 3,
                title: "Real-Time Chatting",
                description:
                    "Communication features designed to allow gamers to connect and exchange messages within the platform.",
            },
            {
                id: 4,
                title: "Discord-Inspired Voice Calling",
                description:
                    "Voice communication designed for gaming conversations, team coordination, and social interactions.",
            },
            {
                id: 5,
                title: "Gaming Posts & Social Feed",
                description:
                    "A social content experience where gamers can share updates, screenshots, stories, and gaming-related posts.",
            },
            {
                id: 6,
                title: "Gameplay Clip Sharing",
                description:
                    "A content-sharing experience focused on memorable gameplay moments, achievements, highlights, and gaming clips.",
            },
            {
                id: 7,
                title: "Friends & Connections",
                description:
                    "Social networking functionality that allows users to discover gamers, send friend requests, and build their own gaming network.",
            },
            {
                id: 8,
                title: "Groups & Gaming Squads",
                description:
                    "Community-focused group functionality designed to help gamers find teammates and connect with players who share similar interests.",
            },
            {
                id: 9,
                title: "User Authentication",
                description:
                    "Account registration and sign-in entry points that provide access to the platform's social experiences.",
            },
        ],

        platformModules: [
            {
                id: 1,
                title: "Social Networking",
                features: [
                    "User Accounts",
                    "Friend Connections",
                    "Friend Requests",
                    "Social Engagement",
                ],
            },
            {
                id: 2,
                title: "Gaming Communities",
                features: [
                    "Gaming Groups",
                    "Community Discussions",
                    "Reddit-Inspired Experiences",
                    "Community Content",
                ],
            },
            {
                id: 3,
                title: "Communication",
                features: [
                    "Real-Time Chatting",
                    "Voice Calling",
                    "Gaming Conversations",
                    "Squad Communication",
                ],
            },
            {
                id: 4,
                title: "Content Sharing",
                features: [
                    "Social Posts",
                    "Gaming Screenshots",
                    "Gameplay Clips",
                    "Gaming Stories",
                ],
            },
        ],

        technicalStack: {
            engineering: [
                "Full Stack Development",
                "Frontend Engineering",
                "Backend Engineering",
                "Application Architecture",
            ],

            communication: [
                "Real-Time Messaging",
                "Voice Communication",
                "Interactive Communication Systems",
            ],

            socialNetworking: [
                "Social Feed",
                "Community Management",
                "Friend Connections",
                "Content Sharing",
            ],

            design: [
                "UI/UX Design",
                "Responsive Design",
                "Interaction Design",
                "Gaming-Focused User Experience",
            ],

            deployment: [
                "Cloudflare Workers",
            ],
        },

        highlights: [
            "Full-stack gaming social media platform",
            "Reddit-inspired community experience",
            "Discord-inspired voice communication",
            "Real-time chatting",
            "Gaming content and clip sharing",
            "Friend connections and gaming squads",
            "Unified gaming social ecosystem",
            "Community-driven application architecture",
        ],

        designPhilosophy:
            "Gaming is more than playing games. It's about the people, communities, friendships, and unforgettable moments created along the way.",

        outcome:
            "A deployed gaming social platform designed to bring gamers, communities, conversations, and gaming content together within one digital experience.",

        theme: "Neon Gaming District",

        quote:
            "Great games create moments. Great communities make them unforgettable.",
    },
};

// ==================================================
// PROJECTS — FULL PAGE VERSION
// ==================================================

export const projectsPage = {
    subtitle: "PLAYER PROJECT ARCHIVE / 003",

    title: "THE MISSION ARCHIVE.",

    highlight: "IDEAS TURNED INTO EXPERIENCES.",

    description:
        "Explore a collection of projects that represent my passion for creative development, UI/UX design, immersive 3D experiences, and full-stack software engineering. Every mission reflects a unique challenge, a creative vision, and the drive to build something extraordinary.",

    stats: [
        {
            id: 1,
            value: "03",
            label: "Featured Projects",
        },
        {
            id: 2,
            value: "02",
            label: "Creative Frontend Projects",
        },
        {
            id: 3,
            value: "01",
            label: "Full Stack Platform",
        },
        {
            id: 4,
            value: "03",
            label: "Live Websites",
        },
    ],

    categories: [
        {
            id: "all",
            label: "All Missions",
        },
        {
            id: "frontend",
            label: "Frontend Development",
        },
        {
            id: "creative",
            label: "Creative Development",
        },
        {
            id: "three-d",
            label: "3D Experiences",
        },
        {
            id: "fullstack",
            label: "Full Stack",
        },
        {
            id: "design",
            label: "UI/UX Design",
        },
    ],

    projects: homeProjects.projects.map((project) => ({
        ...project,
        ...projectDetails[project.id],
    })),

    philosophy: {
        subtitle: "THE CREATIVE PROCESS",

        title: "BUILD BEYOND THE ORDINARY.",

        description:
            "Every project begins with curiosity and evolves through research, design, experimentation, and engineering. My goal is to create digital experiences that combine technical excellence, creative expression, and meaningful functionality.",
    },

    callToAction: {
        subtitle: "NEXT MISSION AVAILABLE",

        title: "LET'S CREATE SOMETHING EXTRAORDINARY.",

        description:
            "Have an idea, a challenge, or an opportunity to collaborate? Let's turn imagination into an experience worth remembering.",

        primaryButton: {
            label: "START A NEW MISSION",
            path: "/contact",
        },

        secondaryButton: {
            label: "EXPLORE MY EXPERTISE",
            path: "/skills",
        },
    },
};
