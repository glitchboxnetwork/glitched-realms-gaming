import { Zap, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { useState } from "react";
import BasicModal from "@/components/ui/modal";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [openModal, setOpenModal] = useState<string | null>(null);

  const modalContent = {
    network: {
      title: "Network Status",
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div>
              <div className="font-medium text-green-500">All Systems Operational</div>
              <div className="text-sm text-muted-foreground">All services are running smoothly</div>
            </div>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Last updated: {new Date().toLocaleString()}</p>
            <p>Uptime: 99.9%</p>
          </div>
        </div>
      )
    },
    terms: {
      title: "Terms of Service",
      content: (
        <div className="space-y-4 text-sm text-muted-foreground max-h-[60vh] overflow-y-auto">
          <p>Welcome to GlitchBox. By accessing our services, you agree to these terms.</p>
          <div>
            <h4 className="font-medium text-foreground mb-2">1. Services</h4>
            <p>GlitchBox provides creative and technical services including graphic design, video editing, web development, and workflow automation.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">2. Use of Services</h4>
            <p>You agree to use our services only for lawful purposes and in accordance with these terms.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">3. Intellectual Property</h4>
            <p>All content, designs, and deliverables created by GlitchBox remain our intellectual property until full payment is received.</p>
          </div>
        </div>
      )
    },
    privacy: {
      title: "Privacy Policy",
      content: (
        <div className="space-y-4 text-sm text-muted-foreground max-h-[60vh] overflow-y-auto">
          <p>At GlitchBox, we take your privacy seriously and are committed to protecting your personal information.</p>
          <div>
            <h4 className="font-medium text-foreground mb-2">Information We Collect</h4>
            <p>We collect information you provide directly to us, such as when you create an account, submit inquiries, or use our services.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">How We Use Your Information</h4>
            <p>We use the information we collect to provide, maintain, and improve our services, communicate with you, and ensure security.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Data Security</h4>
            <p>We implement appropriate technical and organizational measures to protect your personal information.</p>
          </div>
        </div>
      )
    },
    cancellation: {
      title: "Cancellation and Refund",
      content: (
        <div className="space-y-4 text-sm text-muted-foreground max-h-[60vh] overflow-y-auto">
          <p>We want you to be completely satisfied with our services. Please review our cancellation and refund policy below.</p>
          <div>
            <h4 className="font-medium text-foreground mb-2">Cancellation Policy</h4>
            <p>Projects can be cancelled within 48 hours of initial deposit with a full refund. After work has commenced, cancellations are subject to payment for work completed.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Refund Policy</h4>
            <p>Refunds are processed within 7-10 business days. The amount refunded depends on the stage of project completion at the time of cancellation.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">How to Request</h4>
            <p>To request a cancellation or refund, please contact us at sales@glitchbox.net with your project details.</p>
          </div>
        </div>
      )
    },
    shipping: {
      title: "Shipping Policy",
      content: (
        <div className="space-y-4 text-sm text-muted-foreground max-h-[60vh] overflow-y-auto">
          <p>As a digital services company, GlitchBox primarily delivers services electronically. However, this policy covers any physical deliverables.</p>
          <div>
            <h4 className="font-medium text-foreground mb-2">Digital Deliverables</h4>
            <p>All digital files, designs, and assets are delivered electronically via secure cloud storage links within 24 hours of project completion.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Physical Materials</h4>
            <p>For any physical materials (merchandise, printed materials, etc.), shipping times vary based on location. Domestic shipping typically takes 3-5 business days.</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">International Shipping</h4>
            <p>International deliveries may take 7-14 business days and may be subject to customs fees determined by the destination country.</p>
          </div>
        </div>
      )
    }
  };

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "#", label: "GitHub" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#", label: "LinkedIn" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:hello@glitchbox.net", label: "Email" }
  ];

  const quickLinks = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="relative">
                <Zap className="h-8 w-8 text-accent animate-pulse-glow" />
                <div className="absolute inset-0 h-8 w-8 text-secondary opacity-50 animate-ping" />
              </div>
              <span className="text-2xl font-bold text-accent">
                GlitchBox
              </span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-md">
              We're your strategic partner in digital transformation, combining 
              technical mastery with creative brilliance to deliver solutions 
              that exceed expectations.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  className="flex items-center justify-center w-10 h-10 bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6 text-accent">Get in Touch</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div>
                <div className="font-medium">Email</div>
                <a 
                  href="mailto:sales@glitchbox.net" 
                  className="hover:text-accent transition-colors duration-300"
                >
                  sales@glitchbox.net
                </a>
              </div>
              <div>
                <div className="font-medium">Location</div>
                <div>Kolkata, IN</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-primary-foreground/60 text-sm mb-4 md:mb-0">
              © {currentYear} GlitchBox. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <button 
                onClick={() => setOpenModal('network')}
                className="flex items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors duration-300"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Network Status</span>
              </button>
              <button 
                onClick={() => setOpenModal('terms')}
                className="text-primary-foreground/60 hover:text-accent transition-colors duration-300"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => setOpenModal('privacy')}
                className="text-primary-foreground/60 hover:text-accent transition-colors duration-300"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setOpenModal('cancellation')}
                className="text-primary-foreground/60 hover:text-accent transition-colors duration-300"
              >
                Cancellation and Refund
              </button>
              <button 
                onClick={() => setOpenModal('shipping')}
                className="text-primary-foreground/60 hover:text-accent transition-colors duration-300"
              >
                Shipping Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {Object.entries(modalContent).map(([key, { title, content }]) => (
        <BasicModal
          key={key}
          isOpen={openModal === key}
          onClose={() => setOpenModal(null)}
          title={title}
          size="lg"
        >
          {content}
        </BasicModal>
      ))}
    </footer>
  );
};

export default Footer;