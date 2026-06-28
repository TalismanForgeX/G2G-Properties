import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL = "hello@g2gproperties.co.uk";

export default function CopyEmailButton({
  className,
  label = "Copy email",
  email = EMAIL,
}: {
  className?: string;
  label?: string;
  email?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? "Email copied" : `${label} (${email})`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:border-gold/60 hover:text-gold",
        className,
      )}
    >
      {copied ? <Check className="size-3.5 text-gold" /> : <Copy className="size-3.5" />}
      {copied ? "Copied!" : label}
    </button>
  );
}
