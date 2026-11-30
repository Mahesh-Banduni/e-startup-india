import type { CSSProperties } from "react";

export default function LeadershipSection() {
  return (
    <section className="py-scale-lg-20 bg-white">
      <div className="max-w-7xl mx-auto px-scale-md-12">
        <div className="reveal max-w-2xl mx-auto text-center mb-scale-lg-16">
          <span className="inline-flex items-center rounded-full border border-outline bg-secondary px-scale-sm-3 py-scale-sm-1.5 font-label !text-label-xs uppercase tracking-wider text-primary font-bold">
            MEET THE LEADERSHIP
          </span>
          <h2 className="text-headline-xl text-primary mt-scale-sm-2">
            Executive Counsel &amp; Practice Leads
          </h2>
          <p className="para-text-3 !text-muted-gray mt-scale-sm-2">
            Decades of combined expertise across the Ministry of Corporate
            Affairs, DPIIT, and Direct Tax Boards.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-scale-sm-6">
          {[
            {
              img: "/images/founder-arjun.jpg",
              name: "Vikram Malhotra, FCA",
              role: "Managing Partner & Tax Lead",
              roleColor: "text-primary",
              bio: "Former Big-4 Director with 18+ years structuring cross-border Indian entity setups.",
            },
            {
              img: "/images/founder-priya.jpg",
              name: "Pooja Sen, FCS",
              role: "Head of Corporate Governance",
              roleColor: "text-tertiary",
              bio: "Company Secretary specializing in DPIIT recognitions and MCA filings.",
            },
            {
              img: "/images/founder-rahul.jpg",
              name: "Adv. Arjun Dave",
              role: "Principal IP & Counsel",
              roleColor: "text-primary",
              bio: "Intellectual property litigator managing 2,500+ registered trademarks.",
            },
            {
              img: "/images/founder-sneha.jpg",
              name: "Neha Singhania",
              role: "Director of Venture Growth",
              roleColor: "text-tertiary",
              bio: "Ex-VC operating partner assisting startups with pitch readiness and SISFS grants.",
            },
          ].map((member, idx) => (
            <article
              key={member.name}
              className="reveal group h-full bg-white rounded-2xl border border-outline p-scale-sm-6 text-center card-shadow card-shadow-hover hover:border-primary/20"
              style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white ring-1 ring-outline mb-scale-sm-4 shadow-sm transition-transform duration-300 group-hover:scale-105"
              />
              <h3 className="font-label text-label-lg text-primary">
                {member.name}
              </h3>
              <p
                className={`font-label !text-label-xs ${member.roleColor} font-bold mt-1`}
              >
                {member.role}
              </p>
              <p className="para-text-5 !text-muted-gray mt-scale-sm-3 !leading-relaxed">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
