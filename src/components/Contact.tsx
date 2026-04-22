import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().nonempty("Please tell us your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().nonempty("Add a short message").max(1000),
});

const channels = [
  { icon: Mail, title: "Email us", value: "hello@makebeetrip.com", hint: "We reply within 4 hours" },
  { icon: Phone, title: "Call the hive", value: "+91 98765 43210", hint: "Mon–Sat · 9am to 9pm IST" },
  { icon: MapPin, title: "Visit us", value: "Indiranagar, Bangalore", hint: "By appointment only" },
];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const flat: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        if (i.path[0]) flat[String(i.path[0])] = i.message;
      });
      setErrors(flat);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    toast({
      title: "Message received 🐝",
      description: "Our hive will buzz back to you soon.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 honeycomb-pattern opacity-40 -z-10" />

      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            Talk to the hive
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter">
            Let's start a <span className="italic font-light honey-text">conversation.</span>
          </h2>
          <p className="text-muted-foreground mt-5">
            Questions, custom trips, partnerships — send us a note and a real human will reply.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact channels */}
          <div className="lg:col-span-2 space-y-4">
            {channels.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass rounded-3xl p-6 flex items-start gap-4 hover:shadow-honey hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-2xl honey-bg flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform">
                  <c.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{c.title}</p>
                  <p className="font-display text-lg font-bold">{c.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.hint}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-3xl p-8 md:p-10 space-y-5"
            noValidate
          >
            <Field label="Your name" error={errors.name}>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                placeholder="Aarav Kapoor"
                className="h-12 rounded-2xl bg-background/60 focus-visible:ring-primary focus-visible:ring-offset-0 transition-all focus-visible:scale-[1.01]"
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                placeholder="you@hive.com"
                className="h-12 rounded-2xl bg-background/60 focus-visible:ring-primary focus-visible:ring-offset-0 transition-all focus-visible:scale-[1.01]"
              />
            </Field>

            <Field label="Message" error={errors.message}>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                placeholder="Tell us where you'd love to escape to…"
                rows={5}
                className="rounded-2xl bg-background/60 focus-visible:ring-primary focus-visible:ring-offset-0 transition-all focus-visible:scale-[1.005] resize-none"
              />
            </Field>

            <Button
              type="submit"
              variant="honey"
              size="xl"
              disabled={submitting}
              className="w-full group"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

const Field = ({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className="block">
    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
      {label}
    </span>
    {children}
    {error && <span className="text-xs text-destructive mt-1.5 block">{error}</span>}
  </label>
);
