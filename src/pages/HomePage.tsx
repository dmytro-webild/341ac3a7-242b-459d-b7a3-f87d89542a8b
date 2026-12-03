import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="abstract"
      />

      <LoaderNotchSplit
        brand="NexusData"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Next-gen data flow"
          title="Orchestrate data streams in real time"
          description="Connect disparate sources, transform payloads on the fly, and automate complex pipelines with spatial visibility."
          primaryButton={{
            text: "Start free trial",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Explore platform",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Capabilities"
          title="Control every node in your pipeline"
          description="Engineered for high-throughput teams needing complete visual control over complex streaming data architectures."
          items={[
            {
              label: "Ingestion",
              title: "Connect sources",
              description: "Ingest logs, database writes, and event streams from hundreds of endpoints without writing custom glue code.",
              imageSrc: "https://img.b2bpic.net/free-photo/pristine-quiet-hallways-scientific-research-facility-speak-innovation-discovery_91128-4693.jpg",
              imageAlt: "The pristine and quiet hallways of a scientific research facility speak of innovation and discovery",
              cta: {
                text: "Explore sources",
                href: "#contact"
              }
            },
            {
              label: "Processing",
              title: "Transform data",
              description: "Parse, enrich, and filter payloads in transit with sub-millisecond execution times across your active network.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-speed-optical-cable-fast-data-broadband-transfer-fiber-connection-abstract-tech-background_272375-5414.jpg",
              imageAlt: "High speed optical cable fast data broadband transfer fiber connection abstract tech background",
              cta: {
                text: "Explore transform",
                href: "#contact"
              }
            },
            {
              label: "Workflows",
              title: "Automate flows",
              description: "Deploy stateful event triggers, schema validations, and dynamic fallback routing using an intuitive visual rule engine.",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-blue-particle-burst-background_1017-3286.jpg",
              imageAlt: "Abstract blue particle burst background",
              cta: {
                text: "Explore automation",
                href: "#contact"
              }
            },
            {
              label: "Telemetry",
              title: "Monitor health",
              description: "Track system latency, payload volume, and pipeline throughput with instant alerts for unexpected performance bottlenecks.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-watching-business-conference-infographics-computer_482257-119354.jpg",
              imageAlt: "Young woman watching business conference infographics on computer",
              cta: {
                text: "Explore telemetry",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Performance benchmarks"
          title="Built for enterprise throughput"
          description="Tested against massive real-time event spikes without added latency."
          items={[
            {
              value: 98,
              suffix: "%",
              label: "Latency reduction"
            },
            {
              value: "99.99",
              suffix: "%",
              label: "Uptime guarantee"
            },
            {
              value: "1.2",
              suffix: "B+",
              label: "Daily processed flows"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Customer story"
          quote="NexusData replaced five fragmented pipeline tools. Real-time visual monitoring saved our engineering team dozens of triage hours."
          name="James Okafor"
          role="VP of Engineering"
          company="Dataflow AI"
          avatarSrc="https://img.b2bpic.net/free-photo/medium-shot-smiley-programmer-indoors_23-2149101154.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support"
          title="Clear answers for technical teams"
          description="Everything you need to know about setup and trial limits."
          contactLabel="Still curious?"
          contactTitle="Talk with an integration engineer about your pipeline."
          contactButton={{
            text: "Contact team",
            href: "#contact"
          }}
          items={[
            {
              title: "How long is the trial?",
              description: "The free trial lasts 14 days with full access to all features and up to 100GB of processed data."
            },
            {
              title: "Can I integrate custom APIs?",
              description: "Yes. You can attach custom HTTP endpoints, WebSockets, or gRPC services using our SDK."
            },
            {
              title: "What happens if I exceed plan limits?",
              description: "Pipelines keep running without interruption. Overage data is billed at standard tier rates on your next cycle."
            },
            {
              title: "What is your system uptime guarantee?",
              description: "We guarantee 99.99% uptime for enterprise pipelines with real-time automated failover across region clusters."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Try for free"
          title="Ready to map your data streams in 3D?"
          description="Schedule a live architecture walk-through or request instant sandbox access for your engineering team."
          itemsTitle="What happens next"
          items={[
            "Direct setup assistance from a pipeline engineer",
            "Custom schema evaluation and volume estimation",
            "Instant access to full 3D visual sandbox"
          ]}
          note="No credit card required"
          topics={[
            "Real-time stream setup",
            "Custom connector support",
            "Enterprise pipeline tier",
            "General inquiry"
          ]}
          submitText="Start free trial"
          labels={{
            name: "Full name",
            role: "Engineering title",
            phone: "Phone number",
            email: "Work email",
            company: "Company name",
            topic: "Primary deployment goal"
          }}
          placeholders={{
            name: "James Okafor",
            role: "Head of Data Engineering",
            phone: "+1 (415) 890-2341",
            email: "hello@nexusdata.io",
            company: "NexusData",
            topic: "Select your pipeline objective"
          }}
          successText="Thank you. Our data architecture team will reach out within one business hour."
          sendingText="Connecting..."
          errorText="Submission failed. Please try again."
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Transparent plans for growing infrastructure"
          items={[
            {
              label: "Starter",
              title: "Entry Stream",
              description: "For small teams and staging environments testing event pipeline nodes.",
              price: "$49",
              period: "monthly",
              features: [
                "50GB monthly data",
                "Basic stream analytics",
                "Up to 5 pipeline nodes"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/dimly-lit-facility-running-deep-learning-platforms-neural-networks-training_482257-124557.jpg",
              imageAlt: "Dimly lit facility running deep learning platforms and neural networks training",
              cta: {
                text: "Start trial",
                href: "#contact"
              }
            },
            {
              label: "Pro",
              title: "Production Flow",
              description: "For production applications and scaling real-time streaming systems.",
              price: "$199",
              period: "monthly",
              features: [
                "500GB monthly data",
                "Advanced spatial analytics",
                "Unlimited nodes",
                "24/7 priority support"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/modern-server-facility-operating-advanced-ai-tasks-3d-rendering_482257-124597.jpg",
              imageAlt: "Modern server facility operating advanced AI tasks 3D rendering",
              cta: {
                text: "Start trial",
                href: "#contact"
              }
            },
            {
              label: "Enterprise",
              title: "Dedicated Core",
              description: "For high-volume data networks requiring custom isolation and SLAs.",
              price: "$499",
              period: "monthly",
              features: [
                "Multi-terabyte scale",
                "Dedicated processing clusters",
                "Custom SLA and onboarding"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/employees-data-center-deploying-error-checking-utilities-computer_482257-118154.jpg",
              imageAlt: "Employees in data center deploying and error checking utilities on computer",
              cta: {
                text: "Contact sales",
                href: "mailto:hello@nexusdata.io"
              }
            }
          ]}
        />
      </div>
    </>
  );
}
