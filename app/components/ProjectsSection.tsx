"use client";

import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  available: boolean;
}

const projects: Project[] = [
  {
    title: "CineBuffs",
    description:
      "A movie and series review platform where users can explore, rate, and review their favorite films and shows. Built with a focus on clean UI and smooth user experience.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    link: "https://cinebuffs.org",
    available: true,
  },
  {
    title: "Expense Tracker",
    description:
      "A personal finance management app that helps users track daily expenses, categorize spending, and visualize their financial habits over time.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    link: "#",
    available: false,
  },
  {
    title: "School of Science & Technology",
    description:
      "A comprehensive student management system for schools — handles student records, attendance, grades, and administrative workflows in one place.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    link: "#",
    available: false,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-white dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-zinc-400 dark:text-zinc-500 text-sm tracking-widest uppercase mb-3">
            What I have built
          </p>
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white">
            Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors duration-300"
            >
              {/* Title + Badge */}
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {project.title}
                </h3>
                {project.available ? (
                  <span className="text-xs px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full font-medium">
                    Live
                  </span>
                ) : (
                  <span className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-full font-medium">
                    Local
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              {project.available ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-900 dark:text-white hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors duration-200 flex items-center gap-1"
                >
                  Visit Site
                  <span className="text-base">→</span>
                </a>
              ) : (
                <span className="text-sm text-zinc-400 dark:text-zinc-600">
                  Coming soon online
                </span>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
