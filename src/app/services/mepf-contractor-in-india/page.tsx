import { InnerHero, InnerCTA, TextLink } from "@/components/site/inner-page";
import { RelatedProjects } from "@/components/site/related-projects";
import { SERVICES } from "@/data/site-content";
import { getAllProjects } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "MEPF Contractor in India",
  "Integrated mechanical, electrical, plumbing and firefighting contracting across India, from engineering coordination and procurement to installation, commissioning and handover.",
  "/services/mepf-contractor-in-india/",
);

const disciplines = SERVICES.filter((service) =>
  ["svc-hvac", "svc-electrical", "svc-plumbing", "svc-firefighting"].includes(
    service.id,
  ),
);
const stages = [
  [
    "Coordinate the engineering",
    "Review requirements, drawings and service interfaces. Coordinate equipment, distribution routes and access before work reaches the site.",
  ],
  [
    "Plan and install",
    "Connect procurement and work sequences with the project programme. Supervise the installation and inspect materials and workmanship as work progresses.",
  ],
  [
    "Commission and hand over",
    "Test the connected systems, close outstanding items and prepare as-built drawings, operating records and handover documentation.",
  ],
];

export default function MepfPage() {
  const projects = getAllProjects()
    .filter((project) =>
      ["HVAC", "Electrical", "Plumbing", "Firefighting"].every((scope) =>
        project.scope_tags.includes(scope),
      ),
    )
    .slice(0, 3);

  return (
    <>
      <InnerHero
        eyebrow="Integrated MEPF"
        title="MEPF contractors in India."
        description="Mechanical, electrical, plumbing and firefighting services delivered through one coordinated process, from the first drawing to working systems."
        back={{ label: "Services", href: "/services/" }}
      />
      <section className="ue-section">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">Four connected disciplines</p>
              <h2 className="ue-h2">
                One coordinated building services scope.
              </h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {disciplines.map((service) => (
              <article className="ue-inner-card" key={service.id}>
                <div className="ue-inner-card-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <TextLink href={`/services/${service.slug}/`}>
                    Explore {service.name}
                  </TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ue-section ue-inner-soft">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">How we deliver</p>
              <h2 className="ue-h2">From coordinated drawings to handover.</h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {stages.map(([title, text]) => (
              <article className="ue-inner-card" key={title}>
                <div className="ue-inner-card-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <TextLink href="/approach/">Our delivery process</TextLink>
          </div>
        </div>
      </section>
      <section className="ue-section">
        <div className="ue-container">
          <RelatedProjects
            projects={projects}
            heading="Integrated project experience."
          />
          <TextLink href="/services/">
            Explore all engineering services
          </TextLink>
        </div>
      </section>
      <InnerCTA topic="Integrated MEPF contracting" />
    </>
  );
}
