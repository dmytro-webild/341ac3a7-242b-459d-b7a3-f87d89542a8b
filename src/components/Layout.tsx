import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="NexusData"
          navItems={[
            {
              name: "Platform",
              href: "#platform"
            },
            {
              name: "Metrics",
              href: "#work"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Start free trial",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Log in",
            href: "#"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="NexusData"
          note="Intelligent data orchestration platform for real-time streaming pipelines and automated workflow control."
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Pipeline Control",
                  href: "#platform"
                },
                {
                  text: "Enterprise Throughput",
                  href: "#work"
                },
                {
                  text: "Pricing Plans",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Technical FAQ",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Contact Sales",
                  href: "mailto:hello@nexusdata.io"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "GitHub",
              href: "#"
            }
          ]}
          copyright="© 2026 NexusData. All rights reserved."
          legal="Privacy policy, Terms of service"
        />
      </footer>
    </div>
  );
}
