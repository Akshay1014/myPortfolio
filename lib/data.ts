import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'akshay1019cg16@gmail.com',
    phone: '(+91) 9971103979',
    location: 'Delhi, India',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Akshay, I am reaching out to you because...',

    oldPortfolio: 'https://www.legacy.me.toinfinite.dev',
    upworkProfile: 'mailto:akshay1019cg16@gmail.com',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/Akshay1014' },
    { name: 'linkedin', url: 'https://www.linkedin.com/feed/' },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'TypeScript',
            icon: '/logo/ts.png',
        },
        {
            name: 'React.js',
            icon: '/logo/react.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Redux Toolkit',
            icon: '/logo/redux.png',
        },
        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'HTML5 & CSS3',
            icon: '/logo/html5.svg',
        },
        {
            name: 'C++',
            icon: '/logo/cpp.svg',
        },
        {
            name: 'Framer Motion',
            icon: '/logo/framer-motion.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'GitHub',
            icon: '/logo/github.png',
        },
        {
            name: 'Firebase',
            icon: '/logo/firebase.svg',
        },
        {
            name: 'Figma',
            icon: '/logo/figma.svg',
        },
        {
            name: 'Antigravity',
            icon: '/logo/antigravity.svg',
        },
        {
            name: 'Claude',
            icon: '/logo/claude.svg',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Netflix GPT (AI Movie Discovery)',
        slug: 'netflix-gpt',
        liveUrl: 'https://netflix-six.vercel.app/',
        sourceCode: 'https://github.com/Akshay1014/netflix',
        year: 2026,
        description: `
      Designed and built a full-stack streaming-style web app with secure email/password authentication via Firebase Auth and hosting on Firebase Hosting. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>🤖 AI-Powered Search: Integrated OpenAI API to power natural-language movie discovery based on user moods or scenarios.</li>
        <li>🎬 Real-time Movie Metadata: Consumed TMDB REST API for trailers, posters, metadata, and genre filtering.</li>
        <li>🔒 Secure Auth & Hosting: Configured email/password authentication and deployment on Firebase.</li>
        <li>🎨 Responsive Dark UI: Crafted a sleek, Netflix-style dark theme with Tailwind CSS across mobile and desktop.</li>
      </ul>
      `,
        role: `
      Full-Stack / Frontend Developer <br/>
      Owned end-to-end design & development:
      <ul>
        <li>✅ Firebase Auth & Hosting integration for user login & session security</li>
        <li>🤖 OpenAI API prompt engineering & response parsing into clean movie recommendation cards</li>
        <li>🍿 State management with React for category browsing and trailer previews</li>
      </ul>
      `,
        techStack: [
            'React.js',
            'Firebase',
            'OpenAI API',
            'TMDB REST API',
            'Tailwind CSS',
            'Redux Toolkit',
        ],
        thumbnail: '/projects/thumbnail/netflix-gpt.png',
        longThumbnail: '/projects/long/netflix-gpt.png',
        images: [
            '/projects/images/netflix-gpt-1.png',
        ],
    },
    {
        title: 'Task Management App (Persistent Storage)',
        slug: 'todo-app',
        liveUrl: 'https://todo-app-six-phi-40.vercel.app/',
        sourceCode: 'https://github.com/Akshay1014/todo-app',
        year: 2026,
        description: `
      Built a feature-rich task management application with Redux Toolkit for predictable global state, supporting create, edit, delete, complete, and bulk operations on tasks. <br/> <br/>
      
      Key Features:<br/>
      <ul>
        <li>⚡ State Architecture: Redux Toolkit slice structure for global task management</li>
        <li>💾 LocalStorage Persistence: Saved task state surviving page reloads and browser restarts</li>
        <li>🏷️ Status & Tag Filtering: Filtering by status (active / completed / all) and tag-based organization</li>
        <li>🌙 Dark-Mode Toggle: Thoughtful productivity UX with modern Tailwind styling</li>
      </ul>
      `,
        role: `
      Frontend Developer <br/>
      End-to-end implementation:
      <ul>
        <li>✅ Designed state slices for CRUD task operations & bulk actions</li>
        <li>💾 Built persistent storage middleware with localStorage fallback</li>
        <li>🎨 Created clean, accessible UI with status filters and theme toggles</li>
      </ul>
      `,
        techStack: [
            'React.js',
            'Redux Toolkit',
            'Tailwind CSS',
            'LocalStorage',
        ],
        thumbnail: '/projects/thumbnail/todo-app.png',
        longThumbnail: '/projects/long/todo-app.png',
        images: [
            '/projects/images/todo-app-1.png',
        ],
    },
];

export interface IExperience {
    title: string;
    company: string;
    duration: string;
    description?: string;
    location?: string;
    highlights?: string[];
}

export const MY_EXPERIENCE: IExperience[] = [
    {
        title: 'Frontend Developer',
        company: 'Tracktions',
        duration: 'July 2026 – Present',
        description: 'Trading journal SaaS for Indian retail traders',
        location: 'Remote / Delhi, India',
        highlights: [
            'Leading the frontend development with Next.js App Router, TypeScript, and React.',
            'Owning stateful authentication flows, server/client component boundaries, and production API integrations.',
        ],
    },
    {
        title: 'Frontend Intern',
        company: 'Tracktions',
        duration: 'January 2026 – June 2026',
        description: 'Trading journal SaaS for Indian retail traders',
        location: 'Remote / Delhi, India',
        highlights: [
            'Led the migration of the production application from Angular to React with Next.js App Router and TypeScript – owning auth flows (sign-up, login, cookie-based sessions via Next.js middleware).',
            'Built and shipped 5+ customer-facing pages – Home, Features, Broker Integration, Pricing, and Login – from Figma handoff through production deployment using React.js, TypeScript, and TailwindCSS.',
            'Engineered a reusable component library (buttons, form inputs, modals, cards, navigation) that standardized UI and reduced page-build time for new marketing pages by ~40%.',
            'Implemented responsive layouts tested across Chrome, Safari, Firefox, and mobile breakpoints (320px – 1440px), ensuring consistent experience on desktop and mid-range Indian mobile devices.',
            'Improved page-load perception by lazy-loading non-critical components, optimizing image assets, and structuring CSS for minimal repaints; debugged and resolved 30+ pre-launch frontend issues.',
            'Maintained clean Git workflows on GitHub and collaborated daily with product designers and backend engineers to translate Figma prototypes into pixel-accurate components.',
        ],
    },
];

export const MY_EDUCATION = [
    {
        degree: 'B.Tech, Mechanical Engineering',
        institution: 'PDM College of Engineering, Haryana, India',
        year: 'June 2022',
    },
];

export const MY_CERTIFICATIONS = [
    {
        title: 'JLPT N3 (Japanese-Language Proficiency Test)',
        date: 'December 2024',
    },
    {
        title: 'React.js Structured Hands-on Training',
        details: 'Hooks, state management, and component architecture',
    },
];

export const LANGUAGES_SPOKEN = [
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Native' },
    { name: 'Japanese', level: 'JLPT N3 (December 2024)' },
];
