// Edit team content here
const term = "2026-27";
// Reusable role builder + shared role constants (change term once for the whole team)
const role = title => `${title}, ${term}`;
const organizerRole = role("Organizer");
const leadOrganizerRole = role("Lead Organizer");

// Faculty coordinators (image auto-resolved from assets/images/faculty/<name-slug>.jpeg)
const faculty = ["Tanvi Patil", "Aishwarya Churi"];

// Organizers: single source of truth (name + role + details shown on click)
// Image auto-resolves from assets/images/organizers/<name-slug>.jpeg; set `image` to override.
const organizers = [
    { name: "Rajan Sonawane", role: organizerRole, color: "#4285f4", about: "Chapter direction, technical partnerships and cross-team execution.", items: ["Area 1", "Area 2"] },
    { name: "Sahas Bochare", role: leadOrganizerRole, image: "assets/images/organizers/sahas-bochare.jpeg", color: "#ea4335", about: "Community strategy, Google Developer program alignment and flagship events.", items: ["Area 1", "Area 2"] },
    { name: "Rutuja Gharat", role: organizerRole, color: "#34a853", about: "Team operations, student outreach and developer engagement.", items: ["Area 1", "Area 2"] }
];

// name, role, about, line colour, light bg, light text, dark bg, lead, members
// lead/members: a name string (initials) or { name, image } to show a photo
// e.g. { name: "Full Name", image: "assets/images/members/full-name.jpeg" }
// Leave image out of an object to auto-load assets/images/members/<name-slug>.jpeg
const teams = [
    [
        "CodeCraft",
        "Technical & Learning",
        "AI/Gemini, web engineering, Google technologies, workshops and mentoring.",
        "#4285f4", "#d9e4ff", "#08306b", "#06488f",
        { name: "Rudra Jaikar", image: "assets/images/teams/codecraft/rudra-jaikar.png" },
        [
            { name: "" },
            { name: "" },
            { name: "" },
            { name: "" }
        ]
    ],
    [
        "DevPulse",
        "Community, PR & Outreach",
        "Student outreach, campus communication and promotions.",
        "#ea4335", "#ffdad5", "#7a0c05", "#8c0a0a",
        { name: "Tanu Sharma", image: "assets/images/teams/devplus/tanu-sharma.png" },
        [
            { name: "" },
            { name: "" },
            { name: "" },
            { name: "" }
        ]
    ],
    [
        "Epicenter",
        "Events & Operations",
        "Planning, registrations, venue logistics and execution.",
        "#e3a300", "#ffdeaa", "#523500", "#684500",
        { name: "Navyashri Channapragada", image: "assets/images/teams/epicentre/navyashri-channapragada.png" },
        [
            { name: "" },
            { name: "" },
            { name: "" },
            { name: "" }
        ]
    ],
    [
        "PixelPulse",
        "Design & Media",
        "Posters, social creatives, photography and reels.",
        "#34a853", "#94f7a4", "#00461b", "#005824",
        { name: "Devanshu Pal", image: "assets/images/teams/pixelplus/devanshu-pal.JPG" },
        [
            { name: "" },
            { name: "" },
            { name: "" },
            { name: "" }
        ]
    ],
    [
        "DevLog",
        "Content & Documentation",
        "Announcements, reports, write-ups and records.",
        "#7b61ff", "#e6deff", "#2d0e8a", "#4a18c9",
        { name: "Yogesh Yadav", image: "assets/images/teams/devlog/yogesh-yadav.jpeg" },
        [
            { name: "" },
            { name: "" },
            { name: "" },
            { name: "" }
        ]
    ]
    // Turns each row above into an object with named fields
].map(([name, role, about, k, bg, fg, bgd, lead, members]) => ({ name, role, about, k, bg, fg, bgd, lead, members }));
