import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const Contact = () => {
  const contacts = [
    {
      title: "Email",
      description: "Send me an email",
      icon: <Mail size={40} className="text-text" />,
      href: "mailto:gurra_liffner@hotmail.com",
    },
    {
      title: "LinkedIn",
      description: "Let's connect",
      icon: <i className="devicon-linkedin-plain text-4xl text-text" />,
      href: "https://www.linkedin.com/in/gustav-liffner-84443a220/",
    },
    {
      title: "GitHub",
      description: "Explore my code",
      icon: <i className="devicon-github-original text-4xl text-text" />,
      href: "https://github.com/GrumblePuddle",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 pt-20 pb-10">
      <section className="text-center">
        <h1 className="text-5xl font-bold text-heading">Let's get in touch</h1>

        <p className="text-text text-lg max-w-xl mx-auto mt-5">
          Have a question, a project in mind or an exciting opportunity? I'd
          love to hear from you.
        </p>

        <div className="flex items-center justify-center gap-2 mt-5 text-muted">
          <MapPin size={18} className="text-text" />
          <span className="text-text">Västervik, Sweden</span>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
        {contacts.map(({ title, description, icon, href }) => (
          <a
            key={title}
            href={href}
            target={title === "Email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="bg-surface border border-border rounded-2xl p-8
                       flex flex-col items-center gap-3
                       hover:border-accent hover:-translate-y-1
                       transition-all duration-300"
          >
            {icon}

            <h2 className="text-heading text-xl font-bold">{title}</h2>

            <p className="text-text text-center">{description}</p>

            <ArrowUpRight size={18} className="text-text mt-2" />
          </a>
        ))}
      </section>

      <div className="flex items-center justify-center gap-2 mt-10">
        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <p className="text-text">Open to new opportunities</p>
      </div>
    </main>
  );
};

export default Contact;
