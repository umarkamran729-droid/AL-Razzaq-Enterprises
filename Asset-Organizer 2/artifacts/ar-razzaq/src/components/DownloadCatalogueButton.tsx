import { Download, FileText } from "lucide-react";

type Variant = "primary" | "outline" | "compact" | "ghost";

interface DownloadCatalogueButtonProps {
  variant?: Variant;
  label?: string;
  className?: string;
}

const CATALOGUE_URL = `${import.meta.env.BASE_URL}AL-Razzaq-Enterprises-Catalogue.pdf`;

const styles: Record<Variant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-bold tracking-wide uppercase text-sm transition-all hover:bg-primary/90 hover:scale-105 shadow-xl shadow-primary/20",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border-2 border-zinc-950 text-zinc-950 px-8 py-4 font-bold tracking-wide uppercase text-sm transition-all hover:bg-zinc-950 hover:text-primary",
  compact:
    "inline-flex items-center justify-center gap-2 rounded-full bg-zinc-100 text-zinc-950 px-5 py-2.5 font-bold tracking-wide uppercase text-xs transition-all hover:bg-primary hover:text-primary-foreground",
  ghost:
    "inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-primary transition-colors",
};

export function DownloadCatalogueButton({
  variant = "primary",
  label = "Download Full Catalogue",
  className = "",
}: DownloadCatalogueButtonProps) {
  const Icon = variant === "ghost" ? FileText : Download;

  return (
    <a
      href={CATALOGUE_URL}
      download="AL-Razzaq-Enterprises-Catalogue.pdf"
      aria-label={label}
      className={`${styles[variant]} ${className}`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </a>
  );
}
