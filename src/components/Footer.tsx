import { Linkedin, Mail, Facebook, Instagram } from "lucide-react";
import { Footer as FooterUI } from "@/components/ui/footer";
import BasicModal from "@/components/ui/modal";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isTermsOpen, setIsTermsOpen] = React.useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = React.useState(false);

  const socialLinks = [
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" fill="currentColor"/>
        </svg>
      ), 
      href: "https://discord.gg/nmmr3CHRZJ", 
      label: "Discord" 
    },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/company/glitchboxnetwork/", label: "LinkedIn" },
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
        </svg>
      ), 
      href: "https://x.com/glitchboxnetwork/", 
      label: "X (Twitter)" 
    },
    { icon: <Facebook className="h-5 w-5" />, href: "https://www.facebook.com/glitchboxnetwork", label: "Facebook" },
    { icon: <Instagram className="h-5 w-5" />, href: "https://www.instagram.com/glitchboxnetwork/", label: "Instagram" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:info@glitchbox.net", label: "Email" }
  ];

  return (
    <div id="footer">
      <FooterUI
        logo={
          <img 
            src="https://res.cloudinary.com/djxzpihss/image/upload/v1761511342/navbar-logo_qmf2mr.webp" 
            alt="GlitchBox" 
            className="h-10"
          />
        }
        brandName=""
        socialLinks={socialLinks}
        mainLinks={[]}
        legalLinks={[
          { label: "Terms of Service", onClick: () => setIsTermsOpen(true) },
          { label: "Privacy Policy", onClick: () => setIsPrivacyOpen(true) },
        ]}
        copyright={{
          text: (
            <>
              <span className="block lg:inline">© {currentYear} Glitched Realms.</span>{" "}
              <span className="block lg:inline">
                Powered by{" "}
                <a 
                  href="https://glitchbox.net" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GlitchBox
                </a>
                . All rights reserved.
              </span>
            </>
          ),
        }}
      />

      <BasicModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        title="Terms of Service"
        size="xl"
      >
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-muted-foreground mb-4">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using Glitched Realms Minecraft server, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
          </p>

          <h2>2. Server Rules</h2>
          <p>Players must adhere to the following rules:</p>
          <ul>
            <li>No griefing, hacking, or use of unauthorized mods</li>
            <li>Respect all players and staff members</li>
            <li>No advertising or spamming</li>
            <li>Follow staff instructions at all times</li>
            <li>No exploiting bugs or glitches</li>
          </ul>

          <h2>3. Account Responsibility</h2>
          <p>
            You are responsible for maintaining the security of your account and are fully responsible for all activities that occur under your account. We reserve the right to suspend or terminate accounts that violate our terms.
          </p>

          <h2>4. Virtual Items and Currency</h2>
          <p>
            All virtual items, currency, and in-game purchases have no real-world value and cannot be exchanged for real money. We reserve the right to modify, remove, or add virtual items at any time.
          </p>

          <h2>5. Server Availability</h2>
          <p>
            We strive to maintain 24/7 server availability but do not guarantee uninterrupted service. We reserve the right to perform maintenance, updates, or modifications without prior notice.
          </p>

          <h2>6. Content and Conduct</h2>
          <p>
            Users must not upload, post, or transmit any content that is illegal, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable.
          </p>

          <h2>7. Termination</h2>
          <p>
            We reserve the right to terminate or suspend your access to the server immediately, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users of the server.
          </p>

          <h2>8. Disclaimer</h2>
          <p>
            Glitched Realms is not affiliated with, endorsed by, or associated with Mojang Studios or Microsoft Corporation. Minecraft is a trademark of Mojang Studios.
          </p>

          <h2>9. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the server after changes constitutes acceptance of the new terms.
          </p>

          <h2>10. Contact</h2>
          <p>
            For questions about these Terms of Service, please contact us through our Discord server or email at info@glitchbox.net.
          </p>
        </div>
      </BasicModal>

      <BasicModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        title="Privacy Policy"
        size="xl"
      >
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-muted-foreground mb-4">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2>1. Information We Collect</h2>
          <p>We collect the following information when you use our Minecraft server:</p>
          <ul>
            <li>Minecraft username and UUID</li>
            <li>IP address for security purposes</li>
            <li>In-game activity and statistics</li>
            <li>Chat messages and commands</li>
            <li>Connection logs and timestamps</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information to:</p>
          <ul>
            <li>Provide and maintain our server services</li>
            <li>Monitor and prevent rule violations</li>
            <li>Improve server performance and gameplay</li>
            <li>Communicate with players about server updates</li>
            <li>Protect against unauthorized access and abuse</li>
          </ul>

          <h2>3. Data Storage and Security</h2>
          <p>
            We implement appropriate security measures to protect your information from unauthorized access, alteration, disclosure, or destruction. Data is stored securely and access is restricted to authorized personnel only.
          </p>

          <h2>4. Third-Party Services</h2>
          <p>
            Our server may use third-party services for hosting, analytics, and communication. These services have their own privacy policies and we are not responsible for their practices.
          </p>

          <h2>5. Cookies and Tracking</h2>
          <p>
            Our website may use cookies to enhance user experience. You can choose to disable cookies through your browser settings, though this may affect functionality.
          </p>

          <h2>6. Children's Privacy</h2>
          <p>
            Our services are intended for users aged 13 and above. We do not knowingly collect personal information from children under 13. If we become aware of such collection, we will take steps to delete the information.
          </p>

          <h2>7. Data Retention</h2>
          <p>
            We retain player data for as long as necessary to provide our services and comply with legal obligations. Inactive accounts may be deleted after an extended period of inactivity.
          </p>

          <h2>8. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Request access to your personal data</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
          </ul>

          <h2>9. Disclaimer</h2>
          <p>
            Glitched Realms is not affiliated with, endorsed by, or associated with Mojang Studios or Microsoft Corporation. Minecraft is a trademark of Mojang Studios.
          </p>

          <h2>10. Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify users of any material changes by posting the new Privacy Policy on this page.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us through our Discord server or email at info@glitchbox.net.
          </p>
        </div>
      </BasicModal>
    </div>
  );
};

export default Footer;