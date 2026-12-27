'use client';

import { Header } from '../_components/Header';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Package, Github, Lock } from "lucide-react";
import { Footer } from '../_components/Footer';

// Note : Dans Next.js App Router, les metadata se mettent normalement dans un fichier 
// layout.tsx ou page.tsx (version serveur). Comme c'est un "use client", 
// assure-toi d'avoir les métadonnées dans ton layout parent.

export default function ProjetsPage() {
  const projects = [
    {
          title: "Gestion de stock et de matériel informatique",
          repos: [],
          description: "Projet réalisé en stage à l’Université de Reims Champagne-Ardenne (mai - juin 2026) : une application de gestion du stock et des demandes de matériel informatique. J’ai travaillé sur l’analyse du projet, les maquettes, le cahier des charges et la conception de la base de données, puis mis en place et configuré le serveur pour le déploiement.",
          image: "/Images/ProjetStage.png",
          Tags: "Symfony, PHP, MariaDB, JavaScript, HTML, CSS, PHP CS Fixer, Twig CS Fixer, PHPStan, GrumPHP",
          link: "#",
          alt: "Illustration : application interne réalisée en stage",
        },
        {
          title: "WayFinder - Back-end",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/WayFinder-Back" }],
          description: "Projet académique (SAÉ 5.01) mené en équipe de cinq étudiants de l’IUT de Reims : une application web de chasse au trésor complète et conteneurisée, en méthode agile. Les administrateurs créent et gèrent les chasses, les énigmes géographiques (texte, QCM, QR codes, GPS) et les comptes. Une API sécurisée est utilisée par le front-end React. Suivi avec les issues GitLab, branches dédiées et relecture obligatoire de chaque Merge Request.",
          image: "/Images/WayFinder.png",
          Tags: "Symfony 7.4, PHP 8.4, PostgreSQL 16, Twig, Composer, Docker, PHP CS Fixer, Twig CS Fixer, PHPStan, GrumPHP, GitLab",
          link: "#",
          alt: "Page d’accueil de l’application WayFinder - Back-end",
        },
        {
          title: "WayFinder - Front-end",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/WayFinder-Front" }],
          description: "Application de chasse au trésor jouable entièrement en ligne, seul ou en équipe, avec une interface fluide, pensée d’abord pour le mobile et adaptée à tous les écrans. Elle communique avec un back-end Symfony / API Platform via une API REST sécurisée et gère l’authentification, la carte interactive et la position GPS, la résolution des énigmes en temps réel et le score en direct. Suivi avec les issues GitLab, branches dédiées et relecture obligatoire de chaque Merge Request.",
          image: "/Images/WayFinderFront.png",
          Tags: "React 19, TypeScript, Vite, Wouter, Bootstrap 5, Bootstrap Icons, Vite PWA, jsQR, ESLint, Prettier, Stylelint, Husky, GitLab",
          link: "#",
          alt: "Page d’accueil de l’application WayFinder - Front-end",
        },
        {
          title: "Buddy System",
          repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Buddy-System" }],
          description: "Plateforme de mentorat proposée par l’URCA, qui permet aux étudiants internationaux et locaux ainsi qu’aux familles de Reims de se rencontrer, d’échanger et d’organiser des activités : profils, recherche, parrainage, messagerie et événements.",
          image: "/Images/BuddySystem.png",
          Tags: "Symfony 7, PHP 8.4, MariaDB, phpMyAdmin, Twig, Bootstrap 5, JavaScript, Codeception, Foundry, Docker",
          link: "#",
          alt: "Page d'accueil de la plateforme Buddy System",
        },
        {
      title: "La Forme By Sport",
      repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Projet_JEE_LAFBS" }],
      description: "Plateforme complète de gestion de salle de sport développée en Java JEE. Inclut la gestion des abonnements, des plannings et des inscriptions.",
      image: "/Images/essaie_image_perso.png",
      link: "#",
      Tags: "JEE, Java, MVC, Méthode Agile, GitHub, Jira, MariaDB",
      alt: "Interface du logiciel La Forme By Sport - Gestion de salle de sport par Sandjy Gaudin"
    },
    {
      title: "BiblioNice",
      repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Projet_BiblioNice" }, { label: "Version Render", url: "https://github.com/SandjyGAUDIN/BiblioNice-Render" }],
      description: "Application Web de gestion de bibliothèque réalisée avec Laravel. Système de catalogue, gestion des emprunteurs et suivi des retours.",
      image: "/Images/Laravel.png",
      link: "#",
      Tags: "PHP, Laravel, MVC, Méthode Agile, GitLab, MariaDB",
      alt: "Application Web BiblioNice réalisée avec le framework Laravel"
    },
    {
      title: "WorkAdventure",
      repos: [],
      description: "Déploiement et personnalisation d'un bureau virtuel immersif OpenSource pour le laboratoire LICIIS. Adaptation des maps et des fonctionnalités.",
      image: "/Images/WorkAdventure.png",
      link: "#",
      Tags: "TypeScript, GitHub, Méthode Agile, Cahier des charges",
      alt: "Capture d'écran de l'instance WorkAdventure personnalisée par Sandjy Gaudin"
    },
    {
      title: "WordPress LIICIS",
      repos: [],
      description: "Refonte du site web du laboratoire LICIIS. Développement de plugins PHP sur-mesure pour l'intégration de flux de recherche (HAL).",
      image: "/Images/Liciis.png",
      link: "#",
      Tags: "WordPress, PHP, HTML, CSS, JavaScript, Cahier des charges",
      alt: "Site WordPress institutionnel du laboratoire LICIIS"
    },
    {
      title: "Portfolio Professionnel",
      repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/portfolio-sandjy" }],
      description: "Conception et développement de ce portfolio en Next.js. Optimisation SEO, performance et interface utilisateur moderne avec Tailwind CSS.",
      image: "/Images/Portfolio.png",
      link: "#",
      Tags: "Next.js, Tailwind CSS, TypeScript, Vercel, GitHub",
      alt: "Aperçu du portfolio développeur de Sandjy Gaudin"
    },
    {
      title: "Gestion de Service Personnel",
      repos: [{ label: "Voir sur GitHub", url: "https://github.com/SandjyGAUDIN/Projet_Gestion_Employee" }],
      description: "Application desktop robuste développée en C# pour la gestion administrative du personnel et des services en entreprise.",
      image: "/Images/Csharp.png",
      link: "#",
      Tags: "C#, GitHub, MySQL, .NET",
      alt: "Application desktop de gestion en C# et MySQL"
    },
  ];

  return (
    <>
      {/* Balise de titre pour le navigateur (SEO) */}
      <title>Réalisations & Projets Informatiques | Sandjy Gaudin</title>
      <meta name="description" content="Découvrez les projets de Sandjy Gaudin : applications Java JEE, sites Laravel, développements C# et solutions Web sur-mesure à Reims." />

      <Header />
      <main className="min-h-screen bg-gray-900 text-white">
        <section className="py-16 container mx-auto px-4" aria-labelledby="page-title">
          <header className="max-w-3xl mx-auto text-center mb-16">
            <h1 id="page-title" className="text-4xl md:text-5xl font-bold mb-4">
              Mes Réalisations Informatiques
            </h1>
            <p className="text-gray-400 text-lg">
              Une sélection de projets académiques et professionnels illustrant mes compétences en développement logiciel et web.
            </p>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            {projects.map((project, index) => (
              <article key={index} className="h-full">
                <Card 
                  className="bg-gray-800 border-gray-700 h-full flex flex-col shadow-lg overflow-hidden"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.alt} // Utilisation du texte alternatif spécifique
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        priority={index < 2} // Charge les 2 premières images plus vite
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-900/60 to-gray-800 text-blue-200">
                        <Package className="h-10 w-10" aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-widest">Application interne</span>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl text-blue-400">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col">
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {project.Tags && (
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.Tags.split(', ').map((tag, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1 bg-gray-700 text-blue-300 border border-blue-500/30 rounded-md text-xs font-medium"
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
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}