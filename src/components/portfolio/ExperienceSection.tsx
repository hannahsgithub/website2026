const EXPERIENCES = [
    {
        company: "Rippling",
        url: "https://www.rippling.com/",
        role: "Software Engineer Intern",
        location: "San Francisco",
        highlight: "brought Rippling's custom apps into mobile",
        current: true,
    },
    {
        company: "Shopify",
        url: "https://shopify.com",
        role: "Software Engineer Intern",
        location: "Toronto",
        highlight: "building high traffic pages that support billions in merchant financing",
    },
    {
        company: "Voxer",
        url: "https://voxer.com",
        role: "Software Engineer Intern",
        location: "San Francisco",
        highlight: "architected end to end messaging features and integrations used daily by thousands of teams",
    },
    {
        company: "Tamvoes",
        url: "https://tamvoes.com",
        role: "Software Engineer Intern",
        location: "Toronto",
        highlight: "modernized a legacy platform across frontend and backend",
    },
    {
        company: "Radish Cooperative",
        url: "https://radish.coop",
        role: "Software Engineer Intern",
        location: "Montreal",
        highlight: "created internal CRM platform and automated ETL pipelines to help manage partnerships",
    },
];

const ExperiencesSection = () => {
    return (
        <section
            id="experiences"
            className="min-w-[700px] h-full flex flex-col justify-center px-8 pb-8"
        >
            <h2 className="font-handwritten text-4xl text-foreground mb-8">
                where I've been as an intern engineer
            </h2>

            <div className="space-y-6 max-w-[580px]">
                {EXPERIENCES.map((exp) => (
                    <div
                        key={exp.company}
                        className="group relative pl-8 border-l-2 border-border hover:border-primary transition-colors"
                    >
                        {/* Dot on timeline */}
                        <div
                            className={`absolute -left-1.5 top-1 w-3 h-3 rounded-full border-2 transition-colors
                                ${exp.current
                                    ? 'bg-primary border-primary'
                                    : 'bg-background border-border group-hover:border-primary'
                                }`}
                        />

                        <div className="flex items-baseline gap-3 flex-wrap">
                            <a
                                href={exp.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-handwritten text-2xl text-foreground hover:text-primary transition-colors"
                            >
                                {exp.company}
                            </a>
                            <span className="font-sketch text-sm text-muted-foreground">
                                {exp.location}
                            </span>
                            {exp.current && (
                                <span className="font-sketch text-xs text-muted-foreground">
                                    current
                                </span>
                            )}
                        </div>

                        <p className="font-sketch text-foreground/70 mt-1 leading-relaxed">
                            {exp.highlight}
                        </p>
                    </div>
                ))}
            </div>

            {/* Footer note */}
            <div>
                <p className="font-handwritten text-xl text-foreground mt-8 mb-2">beyond the code</p>
                <ul className="list-disc pl-8 space-y-2">
                    <li className="font-sketch text-foreground/80">
                        expanding my "been to" list of restaurants
                    </li>
                    <li className="font-sketch text-foreground/80">
                        honing my bouldering skills
                    </li>
                    <li className="font-sketch text-foreground/80">
                        catching up to the 1100+ One Piece episodes
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default ExperiencesSection;