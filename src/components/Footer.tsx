import { Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Bee } from "./Bee";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-8">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-5">
              <Bee size={36} />
              <span className="font-display font-black text-2xl">
                Make<span className="honey-text">Bee</span>Trip
              </span>
            </div>
            <p className="text-secondary-foreground/70 mb-8 max-w-md">
              From hustle to honey. Curated travel for busy souls who deserve a sweet escape.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="your@email.com"
                className="rounded-full bg-white/10 border-white/20 text-secondary-foreground placeholder:text-secondary-foreground/50 h-12"
              />
              <Button type="submit" variant="honey" className="h-12">
                Join the hive
              </Button>
            </form>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li><a href="#destinations" className="hover:text-primary transition-colors">Destinations</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Stories</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Get in touch</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                hello@makebeetrip.com
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                Bangalore, India
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} Make Bee Trip. Crafted with honey.
          </p>
          <div className="flex items-center gap-2">
            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all hover:-translate-y-1"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
