export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Left - Name */}
        <span className="text-sm text-zinc-400 dark:text-zinc-600">
          © {currentYear} Hedayatullah Noor. All rights reserved.
        </span>

        {/* Right - Links */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/hedayatullah-noor"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 dark:text-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/hedayatullah-noor-17a0772a2/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 dark:text-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-sm text-zinc-400 dark:text-zinc-600 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
