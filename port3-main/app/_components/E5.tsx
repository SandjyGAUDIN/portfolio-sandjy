'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Package, Github, Lock } from "lucide-react";
import Link from "next/link";

export default function E5() {
    const projects = [
        {
          title: "Gestion de stock et de matériel informatique",
          repos: [],
          description: "Stage à l’Université de Reims (2026) : application de gestion du stock et des demandes de matériel informatique, de l’analyse jusqu’au déploiement.",
          image: "/Images/ProjetStage.png",
          Tags: "Symfony, PHP, MariaDB, JavaScript, HTML, CSS, PHP CS Fixer, Twig CS Fixer, PHPStan, GrumPHP",
        },
        {
          title: "WayFinder - Back-end",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/WayFinder-Back" }],
          description: "Back-end d’une application web de chasse au trésor : gestion des chasses, des énigmes géographiques et des comptes, avec une API sécurisée. Projet en équipe de 5.",
          image: "/Images/WayFinder.png",
          Tags: "Symfony 7.4, PHP 8.4, PostgreSQL 16, Twig, Composer, Docker, PHP CS Fixer, Twig CS Fixer, PHPStan, GrumPHP, GitLab",
        },
        {
          title: "WayFinder - Front-end",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/WayFinder-Front" }],
          description: "Interface de jeu pensée pour le mobile : parties seul ou en équipe, énigmes en temps réel, GPS et suivi des scores. Projet en équipe de 5.",
          image: "/Images/WayFinderFront.png",
          Tags: "React 19, TypeScript, Vite, Wouter, Bootstrap 5, Bootstrap Icons, Vite PWA, jsQR, ESLint, Prettier, Stylelint, Husky, GitLab",
        },
        {
          title: "Buddy System",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Buddy-System" }],
          description: "Plateforme de mentorat proposée par l’URCA, qui permet aux étudiants internationaux et locaux ainsi qu’aux familles de Reims de se rencontrer, d’échanger et d’organiser des activités : profils, recherche, parrainage, messagerie et événements.",
          image: "/Images/BuddySystem.png",
          Tags: "Symfony 7, PHP 8.4, MariaDB, phpMyAdmin, Twig, Bootstrap 5, JavaScript, Codeception, Foundry, Docker",
        },
        {
          title: "La Forme By Sport",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Projet_JEE_LAFBS" }],
          description: "Plateforme complète de gestion pour salles de sport (Inscriptions, plannings, abonnements).",
          image: "/Images/essaie_image_perso.png",
          Tags: "JEE, Java, MVC, Méthode Agile, GitHub, Jira"
        },
        {
          title: "BiblioNice",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Projet_BiblioNice" }, { label: "Version Render", url: "https://github.com/SandjyGAUDIN/BiblioNice-Render" }],
          description: "Système de gestion de bibliothèque avec catalogue interactif et emprunts automatisés.",
          image: "/Images/Laravel.png",
          Tags: "PHP, Laravel, MVC, Méthode Agile, GitLab",
        },
        {
          title: "WorkAdventure",
          repos: [],
          description: "Bureau virtuel immersif en local, personnalisation poussée du projet OpenSource.",
          image: "/Images/WorkAdventure.png",
          Tags: "TypeScript, GitHub, Méthode Agile, Cahier des charges",
        },
        {
          title: "WordPress LIICIS",
          repos: [],
          description: "Site web institutionnel avec plugins PHP personnalisés pour le laboratoire LICIIS.",
          image: "/Images/Liciis.png",
          Tags: "WordPress, PHP, HTML/CSS, JavaScript",
        }
      ];

    return (
      <section id="E5" className="py-24 px-4 md:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">Mes réalisations majeures</h2>
          
          <div className="flex flex-wrap justify-center gap-8">
            {projects.map((project, index) => (
              <div key={index} className="flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]">
                <Card className="flex flex-col h-full bg-gray-800/40 border-gray-700 overflow-hidden backdrop-blur-sm shadow-xl">
                  <div className="relative h-48 w-full overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`Projet ${project.title} développé par Sandjy Gaudin`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-900/60 to-gray-800 text-blue-200">
                        <Package className="h-10 w-10" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-widest">Application interne</span>
                      </div>
                    )}
                  </div>
                  <CardHeader className="p-5">
                    <CardTitle className="text-xl text-white">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0 flex-grow flex flex-col justify-between">
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    {project.Tags && (
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.Tags.split(', ').map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-2 py-1 bg-blue-900/30 text-blue-300 border border-blue-800/50 rounded text-[10px] font-bold uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {project.repos.length > 0 ? (
                        project.repos.map((repo) => (
                          <a
                            key={repo.url}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${repo.label} : ${project.title} (nouvel onglet)`}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            {repo.label}
                          </a>
                        ))
                      ) : (
                        <span className="inline-flex items-center gap-2 py-2 text-sm text-gray-400">
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          Code non public
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button 
              asChild
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 py-6 px-10 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95"
            >
              <Link href="/Projets" className="text-lg font-bold text-white">
                Voir toutes mes réalisations
              </Link>
            </Button>
          </div>
        </div>
      </section>
    );
}