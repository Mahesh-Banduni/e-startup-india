import type { CSSProperties } from "react";

export default function RegistrationBenefitsSection() {
  return (
    <section className="bg-surface-variant/50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-scale-md-12">
        <div className="reveal max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-outline bg-white px-3 py-1.5 font-label !text-label-xs font-bold uppercase tracking-wider text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" /> Network Benefits
          </span>
          <h2 className="text-headline-xl text-primary mt-scale-sm-3">
            Why Register with EStartUp India?
          </h2>
          <p className="para-text-3 !text-muted-gray mt-3 !leading-relaxed">
            Expand your professional advisory footprint with verified,
            high-intent founders across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {[
            { icon: "lucide:users", iconColor: "text-accent", title: "Connect with Startups and Entrepreneurs", desc: "Gain direct access to early-stage and venture-backed founders needing entity setup, compliance structuring, and legal contracts." },
            { icon: "lucide:network", iconColor: "text-tertiary", title: "Expand Your Professional Network", desc: "Interact with premier chartered accountants, trademark attorneys, and startup mentors across 28 states and union territories." },
            { icon: "lucide:briefcase", iconColor: "text-accent", title: "Get Business and Client Opportunities", desc: "Receive pre-qualified client briefs matched directly to your specialized domains, fee preferences, and geographic jurisdiction." },
            { icon: "lucide:badge-check", iconColor: "text-tertiary", title: "Showcase Your Expertise & Qualifications", desc: "Feature on our verified directory with your ICAI/ICSI/Bar credentials, industry publications, and client recommendation scores." },
            { icon: "lucide:handshake", iconColor: "text-primary", title: "Collaborate with Industry Experts", desc: "Co-counsel on complex cross-border transactions, intellectual property litigation, and venture capital due diligence audits." },
            { icon: "lucide:trending-up", iconColor: "text-tertiary", title: "Grow Your Professional Career", desc: "Scale your firm revenue with recurring statutory retainers and institutional advisory mandates across growing startup hubs." },
          ].map((b, idx) => (
            <article
              key={b.title}
              className="reveal group rounded-2xl border border-outline/80 bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(10,37,64,0.05)] card-shadow-hover hover:border-primary/20"
              style={{ "--reveal-delay": `${(idx % 3) * 80}ms` } as CSSProperties}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-variant text-primary ring-1 ring-inset ring-outline/70 transition-colors group-hover:bg-primary group-hover:text-white">
                {/* @ts-expect-error iconify-icon is a web component */}
                <iconify-icon icon={b.icon} className={`${b.iconColor} !text-headline-sm`} />
              </div>
              <h3 className="text-headline-sm text-primary">{b.title}</h3>
              <p className="para-text-4 !text-muted-gray mt-2.5 !leading-relaxed">{b.desc}</p>
            </article>
          ))}

          {/* Benefit 7 (wide) */}
          <article className="reveal-scale relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-primary via-primary to-[#12385b] p-6 text-white shadow-[0_14px_34px_rgba(10,37,64,0.2)] sm:p-8 md:col-span-2 lg:col-span-2">
            <div aria-hidden="true" className="absolute -right-14 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute right-0 -top-8 h-40 w-40 rounded-full border border-white/10" />
            <div className="relative z-10 flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent ring-1 ring-inset ring-white/20">
                {/* @ts-expect-error iconify-icon is a web component */}
                <iconify-icon icon="lucide:award" className="text-accent !text-headline-sm" />
              </div>
              <div className="max-w-2xl">
                <span className="font-label !text-label-xs font-bold uppercase tracking-widest text-accent">Stand out in your field</span>
                <h3 className="mt-1 text-headline-sm !text-white">Build Credibility and Visibility</h3>
                <p className="mt-2.5 para-text-4 !leading-relaxed !text-white/80">
                  Co-author founders&apos; legal playbooks, speak on EStartUp India founder webinars, and establish authoritative thought leadership in Indian corporate jurisprudence.
                </p>
              </div>
            </div>
          </article>

          {/* Photo card */}
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-outline/80 shadow-[0_12px_30px_rgba(10,37,64,0.14)]">
            <img
              src="/images/startup-founders.jpg"
              alt="EStartUp India partner advisors and founders"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-6 sm:left-6">
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-label !text-label-xs font-bold uppercase tracking-wide text-primary shadow-sm">
                {/* @ts-expect-error iconify-icon is a web component */}
                <iconify-icon icon="lucide:sparkles" className="text-tertiary" /> Real Mandates
              </span>
              <h3 className="text-headline-sm text-white">Direct Founder Collaboration</h3>
              <p className="mt-1 para-text-5 !text-white/80">Empowering 10,000+ businesses nationwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
