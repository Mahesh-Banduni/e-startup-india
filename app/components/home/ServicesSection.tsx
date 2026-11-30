import { Button } from "../ui";

const serviceCards = [
  {
    title: "Business Registration Services",
    description:
      "Complete incorporation for Private Limited, LLP, OPC, and Partnership entities with fast-track MCA approvals, DIN, and corporate bank accounts.",
    image:
      "/images/business-registration.jpg",
    alt: "Business Registration Services",
    category: "registration",
  },
  {
    title: "Startup India Registration",
    description:
      "DPIIT recognition certification, Section 80-IAC 3-year income tax holiday, angel tax exemption, and fast-track access to government procurement tenders.",
    image:
      "/images/startup-founders.jpg",
    alt: "Startup India Registration",
    category: "registration",
  },
  {
    title: "Business Compliance Services",
    description:
      "End-to-end statutory compliance management, ROC annual filings, director KYC disclosures, board resolutions, and secretarial audit certifications.",
    image:
      "/images/business-compliance.jpg",
    alt: "Business Compliance Services",
    category: "compliance",
  },
  {
    title: "Taxation and GST Services",
    description:
      "Monthly GSTR-1 & GSTR-3B filings, annual GST audits, corporate income tax returns (ITR-6), TDS compliance, and proactive advance tax planning.",
    image:
      "/images/tax-advisory.jpg",
    alt: "Taxation and GST Services",
    category: "compliance",
  },
  {
    title: "Funding and Investment Assistance",
    description:
      "Investor-grade cap table structuring, Startup India Seed Fund (SISFS) grant applications, financial valuations, and VC term-sheet negotiation support.",
    image:
      "/images/funding-advisory.jpg",
    alt: "Funding and Investment Assistance",
    category: "funding",
  },
  {
    title: "Business Plan and Project Report Services",
    description:
      "Detailed Project Reports (DPR), bank loan CMA data formulations, institutional financial feasibility models, and investor-ready strategic pitch presentations.",
    image:
      "/images/business-planning.jpg",
    alt: "Business Plan Services",
    category: "funding",
  },
  {
    title: "Trademark and Intellectual Property Services",
    description:
      "Comprehensive brand name and logo trademark registration (™), international copyright filing, patent advisory, and legal objection defense.",
    image:
      "/images/intellectual-property.jpg",
    alt: "Trademark and IP Services",
    category: "ip",
  },
  {
    title: "Business Consultancy and Advisory Services",
    description:
      "Strategic growth advisory with seasoned CAs and CSs covering corporate restructuring, cross-border entity operations, and risk management frameworks.",
    image:
      "/images/business-consulting.jpg",
    alt: "Business Consultancy Services",
    category: "funding",
  },
];

export default function HomeServicesSection() {
  const displayServices = serviceCards.slice(0, 4);
  return (
    <section id="services" className="py-scale-lg-24 bg-secondary/60 relative">
      <div className="max-w-7xl mx-auto px-scale-md-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-scale-sm-6 pb-scale-sm-6 md:pb-scale-md-8 border-b border-outline">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-scale-sm-1.5 px-scale-sm-3 py-1 rounded-full bg-white border border-outline text-tertiary font-label !text-label-xs font-bold uppercase tracking-wider mb-scale-sm-3">
              {/* @ts-expect-error iconify-icon is a web component */}
              <iconify-icon icon="lucide:sparkles" />
              End-to-End Startup Solutions
            </div>
            <h2 className="text-headline-xl-mobile md:text-headline-xl text-primary tracking-tight">Our Services</h2>
            <p className="mt-scale-sm-3 para-text-3 !text-muted-gray text-pretty">Practical legal, compliance, and growth support for every stage of your business.</p>
          </div>
          <Button href="/services" variant="secondary" size="md" className="shrink-0 self-start md:self-auto border-primary/15 bg-white px-scale-sm-5 font-bold shadow-xs hover:border-primary/30">
            <span>Explore all services</span>
            {/* @ts-expect-error iconify-icon is a web component */}
            <iconify-icon icon="lucide:arrow-right" />
          </Button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-scale-md-12 mt-scale-md-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-scale-sm-5">
          {displayServices.map((card) => (
            <article key={card.title} className="bg-white rounded-xl border border-outline overflow-hidden card-shadow card-shadow-hover transition-all duration-200 flex flex-col group">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-variant border-b border-outline">
                <img src={card.image} alt={card.alt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-scale-sm-5 flex-1 flex flex-col">
                <div>
                  <h3 className="text-headline-sm text-primary leading-tight group-hover:text-accent transition-colors">{card.title}</h3>
                  <p className="mt-scale-sm-2.5 para-text-4 !text-muted-gray !leading-relaxed">{card.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
