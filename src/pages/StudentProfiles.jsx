import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Code2, Rocket } from 'lucide-react';
import SEO from '../components/SEO';

const studentProfiles = [
    {
        id: 1,
        name: "Jordan Smith",
        profession: "AI Researcher",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
        stack: ["React", "Python", "TensorFlow"],
        color: "from-blue-500 to-cyan-400"
    },
    {
        id: 2,
        name: "Sarah Chen",
        profession: "UI Designer",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
        stack: ["Figma", "HTML", "CSS", "React"],
        color: "from-pink-500 to-rose-400"
    },
    {
        id: 3,
        name: "Mike Ross",
        profession: "Full Stack Developer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        stack: ["Next.js", "Node.js", "PostgreSQL"],
        color: "from-emerald-500 to-teal-400"
    },
    {
        id: 4,
        name: "Emily Blunt",
        profession: "Frontend Engineer",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
        stack: ["React", "TailwindCSS", "TypeScript"],
        color: "from-violet-500 to-purple-400"
    },
    {
        id: 5,
        name: "David Miller",
        profession: "Backend Specialist",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
        stack: ["Python", "Django", "PostgreSQL"],
        color: "from-orange-500 to-amber-400"
    },
    {
        id: 6,
        name: "Sophia Yang",
        profession: "Data Scientist",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop",
        stack: ["Python", "R", "SQL"],
        color: "from-blue-600 to-indigo-400"
    },
    {
        id: 7,
        name: "Liam Wilson",
        profession: "Mobile App Developer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
        stack: ["Flutter", "Dart", "Firebase"],
        color: "from-cyan-500 to-blue-400"
    },
    {
        id: 8,
        name: "Olivia Garcia",
        profession: "Web Designer",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
        stack: ["HTML", "CSS", "JS", "SASS"],
        color: "from-purple-500 to-fuchsia-400"
    },
    {
        id: 9,
        name: "Noah Brown",
        profession: "Cybersecurity Analyst",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
        stack: ["Linux", "Python", "Networking"],
        color: "from-slate-600 to-slate-400"
    },
    {
        id: 10,
        name: "Ava Martinez",
        profession: "Cloud Architect",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
        stack: ["AWS", "Docker", "Kubernetes"],
        color: "from-sky-500 to-indigo-500"
    },
    {
        id: 11,
        name: "Lucas Thorne",
        profession: "Game Developer",
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=400&fit=crop",
        stack: ["Unity", "C#", "Blender"],
        color: "from-green-500 to-emerald-400"
    },
    {
        id: 12,
        name: "Isabella Moon",
        profession: "Blockchain Eng.",
        image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=400&h=400&fit=crop",
        stack: ["Solidity", "Go", "Ethereum"],
        color: "from-amber-600 to-yellow-500"
    }
];

const StudentProfiles = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-20 px-4">
            <SEO
                title="Future Talent"
                description="Discover the next generation of innovators. These students have built elite portfolios with Sparkz to launch their careers."
                url="/student-profiles"
            />
            <div className="max-w-7xl mx-auto">
                <Link to="/" className="inline-flex items-center text-gray-400 hover:text-cyan-400 mb-12 transition-colors">
                    <ArrowLeft className="mr-2" size={20} /> Back to Home
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                        Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Talent</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
                        Discover the next generation of innovators. These students have built elite portfolios with Sparkz to launch their careers.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {studentProfiles.map((student, idx) => (
                        <motion.div
                            key={student.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ y: -10 }}
                            className="group relative overflow-hidden rounded-[2rem] bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/30 transition-all"
                        >
                            {/* Gradient Background Decoration */}
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${student.color} opacity-10 blur-2xl group-hover:opacity-30 transition-opacity`}></div>

                            <div className="p-8">
                                <div className="relative mb-6">
                                    <div className={`absolute -inset-1 bg-gradient-to-r ${student.color} rounded-full opacity-20 group-hover:opacity-100 blur transition duration-500`}></div>
                                    <img
                                        src={student.image}
                                        alt={student.name}
                                        className="relative w-24 h-24 rounded-full object-cover border-2 border-white/10"
                                    />
                                    <div className="absolute -bottom-2 -right-2 bg-black border border-white/10 p-2 rounded-xl text-cyan-400 shadow-xl">
                                        <Code2 size={16} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                    {student.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-6 font-medium">
                                    {student.profession}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {student.stack.map(tech => (
                                        <span key={tech} className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-[10px] font-bold uppercase tracking-wider border border-white/5">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <button className="w-full py-3 rounded-xl bg-white/5 text-white text-sm font-bold border border-white/10 hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all flex items-center justify-center group/btn">
                                    View Portfolio
                                    <ExternalLink size={14} className="ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 text-center"
                >
                    <Rocket className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-4">Ready to build your own?</h3>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                        Join these elite students and launch your professional digital identity today.
                    </p>
                    <Link
                        to="/"
                        className="inline-block bg-cyan-500 text-black font-black py-4 px-10 rounded-full text-sm hover:scale-105 transition-transform shadow-[0_0_30px_rgba(34,211,238,0.2)]"
                    >
                        Get Started for Free
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default StudentProfiles;
