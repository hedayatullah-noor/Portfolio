const contactLinks = [
  {
    label: "Email",
    value: "hedayatullah@example.com",
    href: "mailto:hedayatullah@example.com",
    icon: "✉",
  },
  {
    label: "GitHub",
    value: "hedayatullah-noor",
    href: "https://github.com/hedayatullah-noor",
    icon: "⌥",
  },
  {
    label: "LinkedIn",
    value: "Hedayatullah Noor",
    href: "https://www.linkedin.com/in/hedayatullah-noor-17a0772a2/",
    icon: "in",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-zinc-400 dark:text-zinc-500 text-sm tracking-widest uppercase mb-3">
            Get in touch
          </p>
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Contact Me
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg">
            Have a project in mind or just want to say hello? Feel free to reach out.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {contactLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-100 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-500 transition-colors duration-300 group"
            >
              {/* Icon */}
              <span className="text-2xl w-12 h-12 flex items-center justify-center bg-zinc-100 dark:bg-zinc-700 rounded-full font-bold text-zinc-700 dark:text-zinc-300 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-600 transition-colors duration-300">
                {item.icon}
              </span>

              {/* Label */}
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                {item.label}
              </span>

              {/* Value */}
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 text-center">
                {item.value}
              </span>
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-700" />
          <span className="text-zinc-400 dark:text-zinc-600 text-sm">or send a message</span>
          <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-700" />
        </div>

        {/* Simple Message Form */}
        <div className="bg-white dark:bg-zinc-800 rounded-2xl p-8 border border-zinc-100 dark:border-zinc-700">
          <div className="flex flex-col gap-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors duration-200 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors duration-200 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors duration-200 text-sm resize-none"
              />
            </div>

            <button
              type="button"
              className="w-full sm:w-auto sm:self-end px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors duration-300 text-sm"
            >
              Send Message
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
