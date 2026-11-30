import Image from "next/image";
import Link from "next/link";

type ServiceCardProps = {
  image: string;
  alt: string;
  title: string;
  description: string;
  category: string;
  href: string;
  actionLabel: string;
  index: number;
};

export default function ServiceCard({
  image,
  alt,
  title,
  description,
  category,
  href,
  actionLabel,
  index,
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-outline bg-white shadow-[0_8px_24px_rgba(10,37,64,0.055)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_18px_38px_rgba(10,37,64,0.12)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-variant">
        <Image src={image} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/0 to-primary/10" />
        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.12em] text-primary shadow-sm backdrop-blur-sm">{category}</span>
        <span aria-hidden="true" className="absolute bottom-3 right-4 font-display text-4xl font-semibold leading-none text-white/80 drop-shadow-sm">{String(index).padStart(2, "0")}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-primary transition-colors group-hover:text-accent sm:text-xl">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-gray">{description}</p>
        <Link href={href} className="mt-5 inline-flex w-fit items-center gap-2 border-t border-outline pt-4 font-label text-xs font-bold uppercase tracking-[0.1em] text-primary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">
          {actionLabel}<span aria-hidden="true" className="text-base transition-transform group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
