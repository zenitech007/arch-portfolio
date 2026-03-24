// lib/data.ts

export interface PostData {
    id: string;
    authorName: string;
    authorImage: string;
    date: string;
    techStack: string;
    content: string;
    imageSrc: string; // The main thumbnail
    gallery: string[]; // NEW: 1-3 images for the modal
    commentsCount: number;
}

export const portfolioProjects: PostData[] = [
    {
        id: "zendaya-ai",
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Current Focus",
        techStack: "Next.js · OpenAI API · Framer Motion",
        content: "Project Zendaya represents a leap forward in interactive AI assistance. Moving away from rigid chat interfaces to create an experience that feels fluid and responsive. Built with an interactive 'AI orb' component and mapped underlying chat functionality architecture.",
        imageSrc: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000",
            "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000"
        ],
        commentsCount: 24,
    },
    {
        id: "scoresense-revamp",
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Late 2025",
        techStack: "React · TypeScript · Tailwind CSS",
        content: "Scoresense is a data-heavy sports prediction platform focusing on football and basketball analytics. The primary challenge was taking massive, constantly updating datasets and presenting them in a way that is immediately digestible for end-users.",
        imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000",
            "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000"
        ],
        commentsCount: 18,
    },
    {
        id: "amelia-medtech",
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Q4 2025",
        techStack: "React · Supabase · Python",
        content: "Amelia MedTech is a health-focused AI application designed to streamline the patient-provider relationship. Architected the patient portal, which serves as the central hub for users to access their health records and receive AI-driven health insights.",
        imageSrc: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000",
            "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000"
        ],
        commentsCount: 32,
    },
    {
        id: "truefont-pdf",
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Early 2026",
        techStack: "Next.js · Canvas API · UI/UX",
        content: "An AI-powered PDF manipulation tool that operates entirely in the browser but feels as powerful as a native desktop application. The interface prioritizes a distraction-free workspace.",
        imageSrc: "https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=1000"
        ],
        commentsCount: 15,
    },
    {
        id: "zenith-sound-lab",
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Ongoing",
        techStack: "AI Audio · Content Automation",
        content: "An experimental foray into automated, faceless content creation utilizing cutting-edge AI generative models. Established a pipeline that takes thematic prompts and generates high-fidelity background music.",
        imageSrc: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1000",
            "https://images.unsplash.com/photo-1516280440502-869542a441e9?q=80&w=1000"
        ],
        commentsCount: 42,
    },
    {
        id: "nexus-commerce", // The 6th Project
        authorName: "John Doe",
        authorImage: "/images/my-profile-pic.jpg",
        date: "Mid 2025",
        techStack: "Next.js · Stripe · Postgres",
        content: "A high-performance headless e-commerce storefront. Designed to handle high-volume flash sales with zero downtime, utilizing edge caching and seamless Stripe checkout integration.",
        imageSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000",
        gallery: [
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000",
            "https://images.unsplash.com/photo-1472851294608-062f124dcb02?q=80&w=1000",
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000"
        ],
        commentsCount: 28,
    }
];