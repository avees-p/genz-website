import { Separator } from "./ui/separator";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" }
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#" },
    { name: "Resources", href: "#" },
    { name: "Careers", href: "#" }
  ];

  const services = [
    { name: "Individual Therapy", href: "#" },
    { name: "Couples Counseling", href: "#" },
    { name: "Business Consulting", href: "#" },
    { name: "Leadership Training", href: "#" },
    { name: "Team Building", href: "#" },
    { name: "Workshops", href: "#" }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">GenZ Wave</h3>
            <p className="text-white mb-6 text-sm leading-relaxed">
              Transforming lives through professional counseling, strategic consulting, 
              and comprehensive training solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-slate p-2 rounded-full hover:bg-primary-foreground/20 transition-colors"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-slate hover:text-slate-900 transition-colors text-sm"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-slate">
              <div>
                <p>521 clover citadel</p>
                <p>Maharashtra, Pune,</p>
                <p>Maharashtra, India, 411040</p>
              </div>
              <div>
                <p>+91 - 9960261168</p>
                <p>contact@genzwave.in</p>
              </div>
              <div>
                <p>Mon-Fri: 8:00 AM - 7:00 PM</p>
                <p>Sat: 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-8 border-slate-700" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60">
          <p>&copy; 2025 MindBridge Counseling & Consulting. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}