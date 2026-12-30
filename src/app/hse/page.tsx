import Image from "next/image";
import {
  ShieldCheck,
  HeartPulse,
  Leaf,
  HardHat,
  Users,
  ClipboardCheck,
} from "lucide-react";
import { InnerHero, InnerCTA } from "@/components/site/inner-page";
import { CompanySubnav } from "@/components/site/company-subnav";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Health, Safety & Environment",
  "Our HSE commitment, ISO 45001:2018 occupational health and safety management system, safe man-hours milestone and site safety practices.",
  "/hse",
  "/hse/image3.webp",
);

const commitments = [
  {
    icon: ShieldCheck,
    title: "Prevention comes first",
    text: "Preventing accidents, injuries and occupational illnesses through proactive planning, risk identification and effective controls.",
  },
  {
    icon: HeartPulse,
    title: "Worker health & safety",
    text: "A formal, documented Occupational Health and Safety Management System certified to ISO 45001:2018 by International Standards Certification.",
  },
  {
    icon: Leaf,
    title: "Environmental responsibility",
    text: "Providing a safe, healthy and environmentally responsible workplace for employees, clients, subcontractors and the communities where we operate.",
  },
  {
    icon: HardHat,
    title: "Our vision",
    text: "Zero Accidents, Zero Harm, Zero Compromise. We strive to lead safety performance in India’s construction industry and continually improve towards an injury-free work environment.",
  },
  {
    icon: Users,
    title: "Everyone is responsible",
    text: "Safety is the responsibility of every person working with or for Unique Engineers. We promote a proactive safety culture at every level of the organisation.",
  },
  {
    icon: ClipboardCheck,
    title: "Compliance & improvement",
    text: "Complying with applicable local, national and international safety regulations, while continuously monitoring and improving HSE performance.",
  },
];

const practices = [
  {
    title: "Daily coordination",
    items: [
      "Daily HSE coordination meetings",
      "Daily site walkthroughs and safety walks",
      "Daily toolbox talks",
      "Continuous supervision and safety monitoring",
    ],
  },
  {
    title: "Leadership & review",
    items: [
      "Weekly HSE review meetings",
      "Weekly safety walkthroughs by senior management",
      "Leadership commitment from the top down",
      "Performance monitoring and continuous improvement",
    ],
  },
  {
    title: "Training & competence",
    items: [
      "Induction and refresher training",
      "Task-based and specialised safety training",
      "Competent, trained teams",
      "Emergency preparedness and drills",
    ],
  },
  {
    title: "Participation & recognition",
    items: [
      "Safety awareness and motivation programmes",
      "Safety Melas and Safety Week programmes",
      "Safety recognition programmes",
      "Worker safety committees",
      "Employee engagement and a strong safety culture",
    ],
  },
  {
    title: "Risk controls at work",
    items: [
      "Hazard identification and risk control",
      "Effective permit-to-work systems",
      "Safe equipment and working environments",
      "Fatigue, health and well-being management",
    ],
  },
  {
    title: "Reporting & assurance",
    items: [
      "Open reporting and stop-work authority",
      "Internal HSE audits",
      "Site safety inspections and checklists",
      "Near-miss and incident reporting, learning and follow-up",
    ],
  },
];

const evidence = [
  {
    title: "Safe man-hours milestone",
    description: "Our people behind the achievement.",
    photos: [
      [1, "Celebrating 20+ million safe man-hours"],
      [2, "20+ million safe man-hours achievement"],
      [3, "Our safety team and workforce"],
    ] as const,
  },
  {
    title: "Safety culture in action",
    description:
      "Safety events, training, worker participation and recognition across our sites.",
    photos: [
      [4, "Site safety gathering"],
      [5, "Safety awareness session"],
      [6, "Workforce participation in a safety programme"],
      [7, "Site safety engagement"],
      [8, "Recognising safety commitment"],
      [9, "Worker safety recognition"],
      [10, "Safety award presentation"],
      [11, "Safety Week programme"],
      [12, "Team safety pledge"],
      [13, "Workforce safety briefing"],
      [14, "Recognition for safety performance"],
    ] as const,
  },
  {
    title: "Client appreciation",
    description:
      "HSE certificates and recognition received from our clients and project partners.",
    photos: [
      [15, "International Beverages certificate of appreciation"],
      [16, "Shapoorji Pallonji safety recognition"],
      [17, "Britannia Industries certificate of appreciation"],
      [18, "L&T Construction certificate of appreciation"],
      [19, "L&T Construction certificate of honour"],
    ] as const,
  },
];

export default function HsePage() {
  return (
    <>
      <InnerHero
        eyebrow="Health, Safety & Environment"
        title="Safety in every decision."
        description="A core value across our mechanical, electrical, plumbing and firefighting operations. Protecting our people, our partners and the communities around us."
      />
      <CompanySubnav current="/hse" />
      <section className="ue-section">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">Our commitment</p>
              <h2 className="ue-h2">A shared responsibility.</h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {commitments.map(({ icon: Icon, title, text }) => (
              <article className="ue-inner-card" key={title}>
                <div className="ue-inner-card-body">
                  <Icon
                    size={28}
                    aria-hidden
                    style={{ color: "var(--accent-500)", marginBottom: 24 }}
                  />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ue-section ue-inner-soft">
        <div className="ue-container ue-inner-split">
          <div>
            <p className="ue-eyebrow">Safety milestone</p>
            <h2 className="ue-h2">20+ million safe man-hours.</h2>
          </div>
          <div className="ue-inner-copy">
            <p>
              Achieved without any Lost Time Injury (LTI) or fatal accident
              across our MEPF operations.
            </p>
            <p>
              This milestone reflects disciplined work practices, strong
              leadership accountability, a trained workforce, effective risk
              controls and consistent compliance with international safety
              standards. Every safe man-hour represents careful planning and
              responsible execution.
            </p>
          </div>
        </div>
      </section>
      <section className="ue-section">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">Management focus</p>
              <h2 className="ue-h2">Accountability at every level.</h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {[
              [
                "Board of Directors",
                "Quarterly",
                "Safety management system performance reviewed once every quarter.",
              ],
              [
                "Top management",
                "Monthly",
                "Corporate-level review of safety management system performance.",
              ],
              [
                "Project management",
                "Monthly",
                "Project-level review with contractors and suppliers.",
              ],
            ].map(([title, cadence, text]) => (
              <article className="ue-inner-card" key={title}>
                <div className="ue-inner-card-body">
                  <p className="ue-eyebrow">{cadence}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="ue-lead" style={{ marginTop: 32 }}>
            Transparent reporting of dangerous occurrences, near-misses and
            incidents supports our aspiration towards zero injury.
          </p>
        </div>
      </section>
      <section className="ue-section ue-inner-soft">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">Everyday HSE</p>
              <h2 className="ue-h2">How we work towards zero incidents.</h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {practices.map(({ title, items }) => (
              <article className="ue-inner-card" key={title}>
                <div className="ue-inner-card-body">
                  <h3>{title}</h3>
                  <ul className="ue-inner-scope">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {evidence.map(({ title, description, photos }) => (
        <section className="ue-section" key={title}>
          <div className="ue-container">
            <div className="ue-inner-head">
              <div>
                <p className="ue-eyebrow">HSE at Unique</p>
                <h2 className="ue-h2">{title}.</h2>
                <p className="ue-lead">{description}</p>
              </div>
            </div>
            <div className="ue-inner-gallery">
              {photos.map(([id, caption]) => (
                <figure key={id}>
                  <a
                    className="ue-gallery-photo ue-hse-photo"
                    href={`/hse/image${id}.webp`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${caption}`}
                  >
                    <Image
                      src={`/hse/image${id}.webp`}
                      alt={caption}
                      fill
                      sizes="(max-width:640px) 100vw,50vw"
                    />
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}
      <InnerCTA />
    </>
  );
}
