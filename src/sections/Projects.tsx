import BubbleDetail from "../components/BubbleDetail";
import SectionNavigation from "../components/SectionNavigation";
import "../styles/project.css";

interface ProjectsProps {
    onBack: () => void;
    onNext: () => void;
    isMobile: boolean;
  }

interface ProjectItem {
    id: number;
    title: string;
    stack: string;
    description?: string;
    img?: string | null;
    liveUrl?: string;
}

const projects: ProjectItem[] = [
    {
        id: 1,
        title: "Just the Headlines",
        stack: "React Native, NewsAPI",
        description: "Mobile App built with React Native and the NewsAPI updating to the latest headlines in the past 24 hours from various news sources.",
        img: "/images/JTH.png",
        liveUrl: "https://just-the-headlines.vercel.app",
    },
    {
        id: 2,
        title: "The Entrepreneur",
        stack: "Monorepo: React, React Native, Claude API",
        description: "React monorepo utilizing Claude API to allow users to assess the market for their business ideas.",
        img: "/images/entrepreuner.png",
        liveUrl: "https://modern-entrepreneur.vercel.app/",
    },
    {
        id: 3,
        title: "Interactive Congressional Map",
        stack: "Python, Tavily API, Deepseek API, Next.js, Typescript",
        description: "Interactive United States map, displaying information about candidates running for various offices.",
        img: "/images/congressMap.png",
        liveUrl: "https://congressional-map-2026.vercel.app/",
    },
    {
        id: 4,
        title: "Story Genius",
        stack: "React, AWS, GPT-3.5",
        description: "Story Genius leverages the RAG (Retrieval-Augmented Generation) method, combining AWS Elasticsearch for knowledge retrieval and GPT-3.5 Turbo for AI-driven user story generation, streamlining the software development process.",
        img: "/images/storyGenius.png",
        liveUrl: "",
    },
    {
        id: 5,
        title: "Farmers Market",
        stack: "React Native, Expo, Hugging Face API, NY State Open Data API",
        description: "A React Native app to help users discover nearby farmers markets using location-based data. It features an AI-powered chatbot that generates personalized recipes and shopping lists based on market finds.",
        img: "/images/farmersMarket.jpeg",
        liveUrl: "farmers-market-app.vercel.app",
    },
    {
        id: 6,
        title: "Clean Energy Shop",
        stack: "Next.js, Typescript, GraphQL",
        description: "Responsive e-commerce product page, featuring dynamic product data, reusable UI components, interactive quantity selection, and automated testing with Vitest and React Testing Library.",
        img: "/images/kraken.png",
        liveUrl: "https://ecommerce-demo-pied.vercel.app/",
    },
];

function Projects({ onBack, onNext}: ProjectsProps) {
    // const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

    return(
    <section className="projects-section">
        <h2 className="projects-heading">Projects</h2>    
        <SectionNavigation onBack={onBack} onNext={onNext}>
            <div className="projects-grid">
                {projects.map((project) => (
                    <BubbleDetail
                    key={project.id}
                    title={project.title}
                    subtitle={project.stack}
                    description={project.description}
                    img={project.img}
                    liveUrl={project.liveUrl}
                    flippable={true}
                    size="compact"
                    />
                ))}
             </div>
        </SectionNavigation>
    </section>
    );
};

export default Projects;