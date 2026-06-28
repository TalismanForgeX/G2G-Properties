import { useState, type ReactNode } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { Check } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z.string().trim().min(7, "Please enter a phone").max(30),
  enquiry: z.string().min(1, "Choose an enquiry type"),
  interest: z.string().max(120).optional(),
  day: z.string().min(1, "Pick a day"),
  time: z.string().min(1, "Pick a time"),
  notes: z.string().max(500).optional(),
});

const enquiries = ["Sales", "Lettings", "Short Term", "Management", "Cyprus Investment", "Chauffeurs"];
const days = ["Today", "Tomorrow", "This week", "Next week"];
const times = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

export default function BookCallDrawer({ trigger }: { trigger: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    enquiry: "",
    interest: "",
    day: "",
    time: "",
    notes: "",
  });

  const set = <K extends keyof typeof form>(k: K, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setOpen(false);
    setTimeout(() => {
      setForm({ name: "", email: "", phone: "", enquiry: "", interest: "", day: "", time: "", notes: "" });
    }, 400);
  };

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent className="bg-background border-border max-h-[92vh]">
        <div className="mx-auto w-full max-w-2xl overflow-y-auto px-5 pb-10 md:px-8">
          <DrawerHeader className="px-0 pt-4">
            <div className="eyebrow text-gold mb-2">Book a Call</div>
            <DrawerTitle className="display-lg font-display !text-3xl md:!text-5xl">
              Let's talk <span className="serif-italic text-gold">property</span>.
            </DrawerTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Tell us a little about you and we'll call you back at a time that suits.
            </p>
          </DrawerHeader>

          {done ? (
            <div className="py-12 text-center reveal">
              <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-gold text-ink">
                <Check className="size-8" strokeWidth={3} />
              </div>
              <h3 className="display-lg !text-3xl mb-2">You're booked in.</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                A member of the G2G team will call {form.name.split(" ")[0] || "you"} on{" "}
                <span className="text-foreground">{form.day.toLowerCase()}</span> around{" "}
                <span className="text-foreground">{form.time}</span>. Going that extra mile, always.
              </p>
              <Button onClick={reset} className="mt-8 rounded-full bg-gold text-ink hover:bg-gold-soft">
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6 pt-2">
              <div>
                <Label className="eyebrow text-muted-foreground">Enquiry type</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {enquiries.map((q) => (
                    <button
                      type="button"
                      key={q}
                      onClick={() => set("enquiry", q)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                        form.enquiry === q
                          ? "border-gold bg-gold text-ink"
                          : "border-border text-foreground/70 hover:border-gold/60"
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
                {errors.enquiry && <p className="text-xs text-destructive mt-1">{errors.enquiry}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" error={errors.name}>
                  <Input
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Jane Doe"
                    maxLength={80}
                  />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="07…"
                    maxLength={30}
                  />
                </Field>
              </div>

              <Field label="Email" error={errors.email}>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="jane@example.com"
                  maxLength={120}
                />
              </Field>

              <Field label="Property of interest (optional)">
                <Input
                  value={form.interest}
                  onChange={(e) => set("interest", e.target.value)}
                  placeholder="e.g. Seven Sisters 2-bed"
                  maxLength={120}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="eyebrow text-muted-foreground">Day</Label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {days.map((d) => (
                      <button
                        type="button"
                        key={d}
                        onClick={() => set("day", d)}
                        className={`rounded-md border px-3 py-2 text-xs transition-all ${
                          form.day === d
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-border text-foreground/70 hover:border-gold/60"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                  {errors.day && <p className="text-xs text-destructive mt-1">{errors.day}</p>}
                </div>
                <div>
                  <Label className="eyebrow text-muted-foreground">Time</Label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {times.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => set("time", t)}
                        className={`rounded-md border px-2 py-2 text-xs transition-all ${
                          form.time === t
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-border text-foreground/70 hover:border-gold/60"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {errors.time && <p className="text-xs text-destructive mt-1">{errors.time}</p>}
                </div>
              </div>

              <Field label="Notes (optional)">
                <Textarea
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Anything else we should know?"
                  rows={3}
                  maxLength={500}
                />
              </Field>

              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full bg-gold text-ink hover:bg-gold-soft font-medium"
              >
                Book my call
              </Button>
            </form>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label className="eyebrow text-muted-foreground">{label}</Label>
      <div className="mt-2">{children}</div>
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
