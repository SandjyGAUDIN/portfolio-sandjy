"use client";
import { useState } from "react";
import { JSX } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import icons from "./icons";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion"; 

import {
  SiTypescript, SiJavascript, SiHtml5, SiReact, SiPython, SiNextdotjs, SiTailwindcss,
  SiPhp, SiSymfony, SiLaravel, SiRust, SiLua, SiWordpress,
  SiPostgresql, SiMysql, SiSqlite, SiMariadb, SiPhpmyadmin,
  SiGit, SiGitlab, SiGithub, SiDocker, SiEslint, SiPhpstorm, SiApachenetbeanside, SiApachetomcat,
  SiTrello, SiLinux, SiClaude, SiGooglegemini
} from "react-icons/si";
import {
  Palette, Bot, Database, Plug, ShieldCheck, TestTube, SearchCode, Wand2, CheckCheck, Rocket,
  Users, Layers, ClipboardList, Eye, Monitor, PenTool
} from "lucide-react";

type SkillItem = {
  icon: JSX.Element;
  label: string;
};

type SkillsData = {
  languages: SkillItem[];
  databases: SkillItem[];
  services: SkillItem[];
  methods: SkillItem[];
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<keyof SkillsData>("languages");

  const skillsData: SkillsData = {
    languages: [
      { icon: <SiPhp size={40} />, label: "PHP" },
      { icon: <SiSymfony size={40} />, label: "Symfony" },
      { icon: <SiLaravel size={40} />, label: "Laravel" },
      { icon: <Plug size={40} />, label: "API Platform" },
      { icon: <img src="/Images/Logo_C_sharp.svg" alt="" width={40} height={40} />, label: "C# .NET" },
      { icon: <img src="/Images/java.svg" alt="" width={40} height={40} />, label: "Java et Java EE" },
      { icon: <Database size={40} />, label: "SQL" },
      { icon: <SiJavascript size={40} />, label: "JavaScript" },
      { icon: <SiTypescript size={40} />, label: "TypeScript" },
      { icon: <SiReact size={40} />, label: "React" },
      { icon: <SiNextdotjs size={40} />, label: "Next.js" },
      { icon: <SiHtml5 size={40} />, label: "HTML5" },
      { icon: <Palette size={40} />, label: "CSS3" },
      { icon: <SiTailwindcss size={40} />, label: "Tailwind CSS" },
      { icon: <Layers size={40} />, label: "Twig" },
      { icon: <SiWordpress size={40} />, label: "WordPress" },
      { icon: <SiPython size={40} />, label: "Python" },
      { icon: <SiRust size={40} />, label: "Rust (autodidacte)" },
      { icon: <SiLua size={40} />, label: "Lua (autodidacte)" },
    ],
    databases: [
      { icon: <SiPostgresql size={40} />, label: "PostgreSQL" },
      { icon: <SiMariadb size={40} />, label: "MariaDB" },
      { icon: <Database size={40} />, label: "Oracle" },
      { icon: <SiMysql size={40} />, label: "MySQL" },
      { icon: <SiSqlite size={40} />, label: "SQLite" },
      { icon: <SiPhpmyadmin size={40} />, label: "PhpMyAdmin" },
      { icon: <PenTool size={40} />, label: "Conception de bases" },
    ],
    services: [
      { icon: <SiGit size={40} />, label: "Git" },
      { icon: <SiGitlab size={40} />, label: "GitLab et GitLab CI" },
      { icon: <SiGithub size={40} />, label: "GitHub" },
      { icon: <SiDocker size={40} />, label: "Docker" },
      { icon: <TestTube size={40} />, label: "Codeception" },
      { icon: <SearchCode size={40} />, label: "PHPStan" },
      { icon: <Wand2 size={40} />, label: "PHP CS Fixer" },
      { icon: <SiEslint size={40} />, label: "ESLint" },
      { icon: <ShieldCheck size={40} />, label: "GrumPHP" },
      { icon: <SiPhpstorm size={40} />, label: "PhpStorm" },
      { icon: <img src="/Images/visual-studio-code.svg" alt="" width={40} height={40} />, label: "VS Code et Visual Studio" },
      { icon: <SiApachenetbeanside size={40} />, label: "NetBeans" },
      { icon: <SiApachetomcat size={40} />, label: "Tomcat" },
      { icon: <icons.VSCodeIcon size={40} />, label: "Win'Design" },
      { icon: <SiLinux size={40} />, label: "Linux (Ubuntu, Debian)" },
      { icon: <Monitor size={40} />, label: "Windows" },
      { icon: <SiTrello size={40} />, label: "Trello" },
    ],
    methods: [
      { icon: <Users size={40} />, label: "Scrum" },
      { icon: <Layers size={40} />, label: "MVC" },
      { icon: <ClipboardList size={40} />, label: "Analyse des besoins" },
      { icon: <Eye size={40} />, label: "Code review" },
      { icon: <CheckCheck size={40} />, label: "Intégration continue (CI)" },
      { icon: <Rocket size={40} />, label: "Déploiement continu (autodidacte)" },
      { icon: <SiClaude size={40} />, label: "Claude Code" },
      { icon: <Bot size={40} />, label: "ChatGPT" },
      { icon: <SiGooglegemini size={40} />, label: "Gemini" },
      { icon: <Wand2 size={40} />, label: "Mistral" },
    ],
  };

  return (
    <section id="Competences" className="py-24 px-4 md:px-8 bg-gray-900" aria-labelledby="skills-title">
      <h2 id="skills-title" className="text-3xl font-bold text-center mb-12 text-white">
        Stack technique et applications informatiques
      </h2>
      
      <Card className="max-w-4xl mx-auto bg-gray-800 border border-gray-700">
        <CardHeader>
          <nav className="flex flex-wrap justify-center gap-3 mb-6" aria-label="Catégories de compétences">
            {(["languages", "databases", "services", "methods"] as (keyof SkillsData)[]).map((tab) => (
              <Badge
                key={tab}
                onClick={() => setActiveTab(tab)}
                role="button"
                aria-pressed={activeTab === tab}
                className={`cursor-pointer text-sm md:text-base px-6 py-2 rounded-full transition-all
                  ${activeTab === tab
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10"}
                `}
              >
                {tab === "languages" && "Langages & Frameworks"}
                {tab === "databases" && "Bases de données"}
                {tab === "services" && "Outils & Services"}
                {tab === "methods" && "Méthodes & IA"}
              </Badge>
            ))}
          </nav>
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait"> 
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 3000 })]}
                className="w-full"
              >
                <CarouselContent>
                  {skillsData[activeTab].map((skill, index) => (
                    <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                      <div className="p-2">
                        <Card className="bg-gray-700/50 border-gray-600 h-32 flex flex-col items-center justify-center p-4 hover:border-blue-500 transition-all group">
                          <div 
                            className="mb-3 text-gray-300 group-hover:text-blue-400 transition-colors"
                            aria-hidden="true" // L'icône est décorative car le label est en dessous
                          >
                            {skill.icon}
                          </div>
                          <span className="text-white text-xs font-semibold text-center">
                            {skill.label}
                          </span>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex -left-12" aria-label="Compétence précédente" />
                <CarouselNext className="hidden md:flex -right-12" aria-label="Compétence suivante" />
              </Carousel>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    </section>
  );
}