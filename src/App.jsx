import React, { useState, useEffect, useRef } from 'react';
import { User, Code, Briefcase, Mail, Menu, X, ArrowRight, Linkedin, Github, ExternalLink } from 'lucide-react';

// --- Font Injection Hook ---
const useGoogleFont = (fontFamily) => {
    useEffect(() => {
        const link = document.createElement('link');
        link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}:wght@400;700;900&display=swap`;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
        return () => {
            document.head.removeChild(link);
        };
    }, [fontFamily]);
};

// --- Custom Cursor Component ---
const CustomCursor = () => {
    const [points, setPoints] = useState([]);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setCursorPos({ x: e.clientX, y: e.clientY });
            setPoints(prevPoints => [...prevPoints, { x: e.clientX, y: e.clientY }].slice(-40)); 
        };

        window.addEventListener('mousemove', handleMouseMove);

        let animationFrameId;
        const animateTrail = () => {
            setPoints(prevPoints => prevPoints.slice(1)); // Remove the oldest point to create the fading effect
            animationFrameId = requestAnimationFrame(animateTrail);
        };
        animationFrameId = requestAnimationFrame(animateTrail);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50">
            <svg width="100%" height="100%" className="absolute top-0 left-0">
                <defs>
                    <linearGradient id="cursor-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: 'rgba(168, 85, 247, 0)' }} />
                        <stop offset="100%" style={{ stopColor: 'rgba(34, 211, 238, 1)' }} />
                    </linearGradient>
                </defs>
                {points.length > 1 && (
                    <polyline
                        points={points.map(p => `${p.x},${p.y}`).join(' ')}
                        fill="none"
                        stroke="url(#cursor-gradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}
            </svg>
             <div 
                className="absolute w-3 h-3 bg-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee]"
                style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
            />
        </div>
    );
};


// --- Particle Animation Canvas ---
const ParticleCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = document.body.scrollHeight; // Make canvas as tall as the page
        };
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                this.color = `rgba(147, 112, 219, ${Math.random() * 0.5 + 0.2})`; // MediumPurple with opacity
            }
            update() {
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
                this.x += this.speedX;
                this.y += this.speedY;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            particles = [];
            const numberOfParticles = (canvas.width * canvas.height) / 15000;
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            requestAnimationFrame(animate);
        };

        resizeCanvas();
        init();
        animate();

        window.addEventListener('resize', () => {
            resizeCanvas();
            init();
        });
        
        return () => window.removeEventListener('resize', resizeCanvas);

    }, []);

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0" />;
};


// --- SVG Logo Components ---
const ReactLogo = () => (
    <svg viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-sky-400">
        <circle cx="0" cy="0" r="2" fill="currentColor"></circle>
        <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="10" ry="4.5"></ellipse>
            <ellipse rx="10" ry="4.5" transform="rotate(60)"></ellipse>
            <ellipse rx="10" ry="4.5" transform="rotate(120)"></ellipse>
        </g>
    </svg>
);

const JsLogo = () => (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <path fill="#f7df1e" d="M0 0h32v32H0z"/>
        <path d="M21.02 20.86c.52.82 1.54 1.46 2.82 1.46 1.4 0 2.18-.66 2.18-1.58 0-.92-.58-1.38-2.34-1.94l-.9-.28c-2.2-.68-3.66-1.92-3.66-4.28 0-2.28 1.8-4.04 4.52-4.04 2.12 0 3.64.78 4.62 2.54l-2.24 1.44c-.44-.98-1.1-1.3-1.98-1.3-.82 0-1.34.46-1.34 1.12 0 .8.54 1.16 1.94 1.6l.88.28c2.56.82 4.02 2.04 4.02 4.56 0 2.62-2.02 4.34-5.12 4.34-2.84 0-4.66-1.4-5.5-3.02l2.2-1.38zM12.4 22.06h3.06l1.82-10.56h-3.04l-1.84 10.56z"/>
    </svg>
);

const TailwindLogo = () => (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-cyan-400">
      <path fill="currentColor" d="M9.8 16.2c0-1.3 1-2.3 2.3-2.3s2.3 1 2.3 2.3-1 2.3-2.3 2.3-2.3-1-2.3-2.3zm10-2.3c-1.3 0-2.3 1-2.3 2.3s1 2.3 2.3 2.3 2.3-1 2.3-2.3-1-2.3-2.3-2.3zM16 4C9.4 4 4 9.4 4 16s5.4 12 12 12 12-5.4 12-12S22.6 4 16 4zm0 20c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
    </svg>
);

const NodeLogo = () => (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-400">
        <path fill="currentColor" d="M25.4 8.6l-9.9-5.7c-.6-.3-1.3-.3-1.9 0L3.7 8.6c-.6.3-1 .9-1 1.6v11.5c0 .7.4 1.3 1 1.6l9.9 5.7c.3.2.6.2.9.2s.6-.1.9-.2l9.9-5.7c.6-.3 1-.9 1-1.6V10.2c0-.7-.4-1.3-1-1.6zM15.5 24.3L6 18.8V11l9.5 5.5v7.8zm1-13.3L7.1 6.2l9.4-5.4 9.4 5.4-9.4 4.8zm9.4 7.8L16.5 24.3v-7.8l9.5-5.5v7.6z"/>
    </svg>
);

const HtmlLogo = () => ( <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-orange-500"><path fill="currentColor" d="M2 2h28l-2.5 28L16 32 4.5 30 2 2zM16 5l10 1-1 11.5h-9v-4h4.5l.5-4H16v-4zm-1 15.5l-4.5-1.2-.5-5.3h4v4h-3l.2 1.5 3.3 1z"/></svg> );
const CssLogo = () => ( <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-500"><path fill="currentColor" d="M2 2h28l-2.5 28L16 32 4.5 30 2 2zM16 5l10 1-1 11.5h-9v-4h4.5l.5-4H16v-4zm-1 15.5l-4.5-1.2-.5-5.3h4v4h-3l.2 1.5 3.3 1z"/></svg> );
const ExpressLogo = () => ( <div className="w-8 h-8 flex items-center justify-center"><span className="text-2xl font-black text-gray-400">Ex</span></div> );
const GitLogo = () => ( <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-500"><path fill="currentColor" d="M29.6 14.3l-12-12a1 1 0 00-1.4 0l-12 12a1 1 0 000 1.4l12 12a1 1 0 001.4 0l12-12a1 1 0 000-1.4zM16 24a8 8 0 110-16 8 8 0 010 16z"/><circle cx="16" cy="16" r="4" fill="#fff"/></svg> );


// --- Data for Skills ---
const skillsData = [
    { name: 'React', logo: <ReactLogo />, description: 'A JavaScript library for building user interfaces, allowing for the creation of reusable UI components.' },
    { name: 'JavaScript', logo: <JsLogo />, description: 'The core programming language of the web, enabling dynamic and interactive content.' },
    { name: 'Tailwind CSS', logo: <TailwindLogo />, description: 'A utility-first CSS framework for rapidly building custom user interfaces without leaving your HTML.' },
    { name: 'HTML5', logo: <HtmlLogo />, description: 'The standard markup language for documents designed to be displayed in a web browser.' },
    { name: 'CSS3', logo: <CssLogo />, description: 'The language used to style and lay out web pages — for example, to alter the font, color, size, and spacing.' },
    { name: 'Node.js', logo: <NodeLogo />, description: 'A back-end JavaScript runtime environment that runs on the V8 engine and executes JavaScript code outside a web browser.' },
    { name: 'Express', logo: <ExpressLogo />, description: 'A minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.' },
    { name: 'Git & GitHub', logo: <GitLogo />, description: 'A distributed version control system for tracking changes in source code during software development.' },
];

// Intro Screen Component
const IntroScreen = () => {
    return (
        <>
            <style>{`
                @keyframes typing { from { width: 0 } to { width: 100% } }
                @keyframes blink-caret { from, to { border-color: transparent } 50% { border-color: #6366f1; } }
                .animate-typing { animation: typing 2s steps(12, end), blink-caret .75s step-end infinite; }
            `}</style>
            <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-center text-white font-mono">
                <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-bold overflow-hidden whitespace-nowrap border-r-4 border-r-indigo-500 pr-5 animate-typing">
                        Aditya Deb
                    </h1>
                </div>
                 <p className="mt-4 text-lg text-slate-400">Welcome to my portfolio.</p>
            </div>
        </>
    );
};

// Gradient Text Component
const GradientText = ({ children, className }) => (
    <span className={`bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text ${className}`}>
        {children}
    </span>
);

// Main App Component
const App = () => {
    useGoogleFont('Poppins');
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    // Effect to handle scroll and update active section
    useEffect(() => {
        const sections = ['home', 'about', 'skills', 'projects'];
        const handleScroll = () => {
            const scrollY = window.scrollY;
            let currentSection = 'home';

            for (const id of sections) {
                const section = document.getElementById(id);
                if (section) {
                    const sectionTop = section.offsetTop - 100; // Offset for header height
                    const sectionHeight = section.offsetHeight;
                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        currentSection = id;
                        break;
                    }
                }
            }
            setActiveSection(currentSection);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    };
    
    if (loading) return <IntroScreen />;

    // --- Custom Background Styles for Projects ---
    const portfolioBg = `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80' width='80' height='80' fill='none' stroke-width='1' stroke='%23384256'%3e%3ctext x='10' y='20' font-family='monospace' font-size='12' fill='%23384256'%3e&lt;%2f&gt;%3c/text%3e%3ctext x='45' y='60' font-family='monospace' font-size='12' fill='%23384256'%3e{}%3c/text%3e%3c/svg%3e")`;
    const projectManagerBg = `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke-width='2' stroke='%23384256'%3e%3cpath d='M0 .5 L32 .5 M0 16 L32 16 M.5 0 L.5 32 M16 0 L16 32'/%3e%3c/svg%3e")`;
    const atmBg = `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3e%3cpath d='M0 20h10m10 0h10M20 0v10m0 10v10' stroke='%23047857' stroke-width='1' fill='none'/%3e%3ccircle cx='10' cy='20' r='2' fill='%2310B981'/%3e%3ccircle cx='20' cy='10' r='2' fill='%2310B981'/%3e%3ccircle cx='30' cy='20' r='2' fill='%2310B981'/%3e%3ccircle cx='20' cy='30' r='2' fill='%2310B981'/%3e%3c/svg%3e")`;

    const portfolioStyle = { backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.97), rgba(15, 23, 42, 0.97)), ${portfolioBg}` };
    const projectManagerStyle = { backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.97), rgba(15, 23, 42, 0.97)), ${projectManagerBg}` };
    const atmStyle = { backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.97), rgba(15, 23, 42, 0.97)), ${atmBg}` };

    return (
        <div style={{ fontFamily: "'Poppins', sans-serif" }} className="bg-slate-900 min-h-screen text-slate-300 antialiased relative cursor-none">
            <CustomCursor />
            <ParticleCanvas />
            <div className="relative z-10">
                {/* Header */}
                <header className="bg-slate-900/70 backdrop-blur-lg fixed top-0 left-0 right-0 z-50">
                    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                        <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-2xl font-bold text-white">
                            <GradientText>Aditya Deb</GradientText>
                        </a>
                        <nav className="hidden md:flex items-center space-x-2">
                            {['Home', 'About', 'Skills', 'Projects'].map(item => {
                                const id = item.toLowerCase();
                                return (
                                    <a
                                        key={id}
                                        href={`#${id}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection(id);
                                        }}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                                            ${activeSection === id
                                                ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-md shadow-purple-500/20'
                                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                                            }
                                        `}
                                    >
                                        {item}
                                    </a>
                                );
                            })}
                        </nav>
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-white">
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                    {isMenuOpen && (
                        <nav className="md:hidden bg-slate-900 px-4 pt-2 pb-4 border-t border-slate-800">
                            <div className="flex flex-col space-y-2">
                            {['Home', 'About', 'Skills', 'Projects'].map(item => {
                                const id = item.toLowerCase();
                                return (
                                    <a
                                        key={id}
                                        href={`#${id}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollToSection(id);
                                        }}
                                        className={`px-4 py-2 rounded-md text-base font-medium text-center transition-all duration-300
                                            ${activeSection === id
                                                ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-md'
                                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                            }
                                        `}
                                    >
                                        {item}
                                    </a>
                                );
                            })}
                            </div>
                        </nav>
                    )}
                     <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                </header>

                <main className="pt-20">
                    {/* Home Section */}
                    <section id="home" className="min-h-[calc(100vh-5rem)] flex items-center justify-center relative overflow-hidden">
                        <div className="container mx-auto px-6 text-center relative z-10">
                            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
                                Hi, I'm <GradientText>Aditya Deb</GradientText>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-3xl mx-auto">
                                Weaving logic and creativity into seamless web experiences, one line of code at a time.
                            </p>
                            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                               className="group relative inline-flex items-center justify-center bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold py-3 px-8 rounded-full overflow-hidden transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/30">
                               <span className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></span>
                               <span className="relative flex items-center">View My Work <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20}/></span>
                            </a>
                        </div>
                    </section>

                    <section id="about" className="py-20 md:py-32 bg-slate-900/50">
                        <div className="container mx-auto px-6">
                            <div className="max-w-4xl mx-auto text-center">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                    <GradientText>About Me</GradientText>
                                </h2>
                                <p className="text-xl text-slate-300 leading-loose">
                                    I'm a <GradientText>third-year B.Tech student at IEM, Kolkata</GradientText>, with a <GradientText>deep-rooted passion for coding</GradientText> that started with learning Java and C++ in school. Web development has become the perfect outlet for my creativity, allowing me to <GradientText>build interactive and engaging digital experiences</GradientText>. I've been on this learning journey since my first year, and this portfolio is a proud milestone as my first major project. When I'm not in front of a screen, you'll likely find me <GradientText>at the piano</GradientText>; music is my go-to stress reliever and another passion I love to explore.
                                </p>
                            </div>
                        </div>
                    </section>
                    
                    <section id="skills" className="py-20 md:py-32 relative">
                        <div className="container mx-auto px-6 relative z-10">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                    <GradientText>My Skills</GradientText>
                                </h2>
                                <p className="text-lg text-slate-400">Technologies I work with.</p>
                            </div>
                            <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-center">
                                {skillsData.map((skill) => (
                                    <SkillCard key={skill.name} name={skill.name} logo={skill.logo} description={skill.description} />
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="projects" className="py-20 md:py-32 bg-slate-900/50">
                        <div className="container mx-auto px-6">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                   <GradientText>Projects</GradientText>
                                </h2>
                                <p className="text-lg text-slate-400">A selection of my recent work.</p>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                               <ProjectCard title="Personal Portfolio" description="A personal portfolio about me and my skills and projects" techStack={['React', 'Tailwind CSS']} liveUrl="#" repoUrl="#" bgStyle={portfolioStyle} />
                               <ProjectCard title="Project Manager by Aditya" description="A comprehensive tool to boost productivity. Users can effortlessly add, delete, and create new tasks, while also setting timely reminders to stay on track." techStack={['React', 'Tailwind CSS', 'Github']} liveUrl="https://taskmanager-mauve-rho.vercel.app/" repoUrl="https://github.com/adityadeb977/taskmanager" bgStyle={projectManagerStyle} />
                               <ProjectCard title="ATM Interface" description="A command-line ATM interface built in Java as part of an internship with Codsoft, simulating basic banking transactions like withdrawals, deposits, and balance checks." techStack={['Java']} liveUrl="#" repoUrl="https://github.com/adityadeb977/CODSOFT/blob/main/ATM_INTERFACE.java" bgStyle={atmStyle} />
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-slate-900">
                    <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                    <div className="container mx-auto px-6 text-center py-12">
                        <h3 className="text-3xl font-bold text-white mb-4"><GradientText>Lets Connect!</GradientText></h3>
                        <p className="text-slate-400 mb-6">I would love to connect with other like minded developers. Here is my linkedin link to connect with me</p>
                        <div className="flex justify-center items-center space-x-6">
                            <a href="https://github.com/adityadeb977" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transform hover:scale-110 transition-all duration-300">
                                <Github size={28} />
                            </a>
                            <a href="https://www.linkedin.com/in/aditya-deb-673b2528a/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transform hover:scale-110 transition-all duration-300">
                                <Linkedin size={28} />
                            </a>
                        </div>
                        <p className="text-slate-500 mt-8 text-sm">&copy; {new Date().getFullYear()} Aditya Deb. All Rights Reserved.</p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

// SkillCard Component
const SkillCard = ({ name, logo, description }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Tooltip */}
            <div 
                className={`absolute bottom-full mb-4 w-72 p-4 bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/50 text-white text-sm rounded-xl shadow-2xl shadow-purple-500/10 z-20 transform -translate-x-1/2 left-1/2 transition-all duration-300 ease-in-out pointer-events-none
                ${isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}`}
            >
                <p className="font-bold text-lg mb-2 text-cyan-400">{name}</p>
                <p className="text-slate-300 text-sm">{description}</p>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-slate-800"></div>
            </div>
            
            {/* The actual card */}
            <div className="group relative bg-slate-800/50 p-6 rounded-lg backdrop-blur-sm border border-slate-800 hover:border-purple-500/50 transition-all duration-300">
                <div className="absolute -inset-px bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                <div className="relative flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-slate-900/70 rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
                        {logo}
                    </div>
                    <h3 className="font-bold text-white">{name}</h3>
                </div>
            </div>
        </div>
    );
};

// ProjectCard Component
const ProjectCard = ({ title, description, techStack, liveUrl, repoUrl, bgStyle }) => (
    <div style={bgStyle} className={`group relative rounded-lg overflow-hidden border border-slate-800 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 bg-cover bg-center ${!bgStyle && 'bg-slate-800/50'}`}>
        <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-purple-500 to-cyan-500 group-hover:w-full transition-all duration-500"></div>
        <div className="p-6 flex flex-col h-full bg-slate-800/80 backdrop-blur-sm">
            <div className="flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-slate-400 mb-4 text-sm">{description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {techStack.map(tech => (
                        <span key={tech} className="bg-slate-700 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-full">{tech}</span>
                    ))}
                </div>
            </div>
            {(liveUrl !== "#" || repoUrl !== "#") && (
                <div className="flex space-x-4 mt-auto pt-4 border-t border-slate-700/50">
                    {liveUrl !== "#" && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Live Demo</a>}
                    {repoUrl !== "#" && <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">GitHub</a>}
                </div>
            )}
        </div>
    </div>
);

export default App;
