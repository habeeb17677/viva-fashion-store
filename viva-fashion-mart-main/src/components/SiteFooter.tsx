import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-9 w-9 rounded-full bg-gradient-gold grid place-items-center font-display font-bold text-gold-foreground">V</span>
            <span className="font-display text-xl">Viva Fashion Mart</span>
          </div>
          <p className="text-sm text-primary-foreground/80 leading-relaxed">
            Kansas City's beloved fashion destination — a marketplace of little
            shops bursting with clothing, shoes and accessories at unbeatable
            prices since the day we opened our doors.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="#" aria-label="Instagram" className="h-10 w-10 grid place-items-center rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="h-10 w-10 grid place-items-center rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li><Link to="/collections" className="hover:text-accent">Collections</Link></li>
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/visit" className="hover:text-accent">Visit Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Find Us</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" /> 4305 State Ave, Kansas City, KS 66102</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" /> (913) 287-8008</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-accent shrink-0" /> Opens 10:00 AM daily</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 text-xs text-primary-foreground/60 flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} Viva Fashion Mart. All rights reserved.</span>
          <span>Located in the Midway Shopping Center</span>
        </div>
      </div>
    </footer>
  );
}
