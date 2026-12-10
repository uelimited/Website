import { InnerHero, InnerCTA, TextLink } from "@/components/site/inner-page";
import { RelatedProjects } from "@/components/site/related-projects";
import { getProjectsByService } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Air Conditioning Contractor in India",
  "Air conditioning engineering, installation, testing and commissioning for commercial and industrial facilities across India, including chilled-water and VRF systems.",
  "/services/air-conditioning-contractor-in-india/",
  "/services/hvac-hero.jpg",
);

const scope = [
  [
    "Cooling system planning",
    "Heat-load assessment and equipment selection aligned with the building’s occupancy, operating conditions and cooling requirements.",
  ],
  [
    "Chilled-water systems",
    "Central cooling plants, pumps, chilled-water distribution and associated equipment coordinated with the wider building services.",
  ],
  [
    "VRF and VRV systems",
    "Variable refrigerant flow systems with indoor and outdoor units, refrigerant piping and controls for zoned cooling.",
  ],
  [
    "Air distribution",
    "Air-handling units, terminal equipment and ductwork coordinated around access, ventilation and maintenance requirements.",
  ],
  [
    "Controls and integration",
    "Cooling controls and building management interfaces that connect equipment operation with monitoring and control.",
  ],
  [
    "Testing and commissioning",
    "Installation checks, air and water balancing, start-up and performance verification before handover.",
  ],
];

export default function AirConditioningPage() {
  const projects = getProjectsByService("svc-hvac")
    .filter((project) => project.information_status !== "placeholder")
    .slice(0, 3);

  return (
    <>
      <InnerHero
        eyebrow="Air conditioning"
        title="Air conditioning contractors in India."
        description="Engineering and installation of cooling systems for commercial and industrial facilities, from system selection to commissioning and handover."
        image="/services/hvac-hero.jpg"
        back={{ label: "Services", href: "/services/" }}
      />
      <section className="ue-section">
        <div className="ue-container">
          <div className="ue-inner-head">
            <div>
              <p className="ue-eyebrow">Our scope</p>
              <h2 className="ue-h2">
                Cooling systems built around the facility.
              </h2>
            </div>
          </div>
          <div className="ue-inner-cards">
            {scope.map(([title, text]) => (
              <article className="ue-inner-card" key={title}>
                <div className="ue-inner-card-body">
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
            <p className="ue-eyebrow">Connected engineering</p>
            <h2 className="ue-h2">
              Air conditioning within the complete HVAC system.
            </h2>
          </div>
          <div className="ue-inner-copy">
            <p>
              Cooling equipment works alongside ventilation, mechanical
              distribution and controls. Our HVAC scope brings these systems
              together for coordinated installation, testing and operation.
            </p>
            <TextLink href="/services/hvac-company-in-india/">
              Explore our full HVAC capabilities
            </TextLink>
          </div>
        </div>
      </section>
      <section className="ue-section">
        <div className="ue-container">
          <RelatedProjects
            projects={projects}
            heading="Related HVAC project experience."
          />
          <TextLink href="/projects/?service=hvac">
            Explore HVAC projects
          </TextLink>
        </div>
      </section>
      <InnerCTA topic="Air conditioning" />
    </>
  );
}
