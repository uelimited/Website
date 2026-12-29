"use client";

import { Tabs } from "@base-ui/react/tabs";
import Image from "next/image";
import type { Image as ProjectImage } from "@/data/cms/types";

const categories = [
  { id: "overall", label: "Overall" },
  { id: "execution", label: "Site execution" },
  { id: "awards", label: "Awards & celebrations" },
] as const;

export function ProjectGallery({
  name,
  photos,
  overview,
  video,
}: {
  name: string;
  photos: ProjectImage[];
  overview?: ProjectImage;
  video?: string | null;
}) {
  const images = overview
    ? [overview, ...photos.filter((photo) => photo.src !== overview.src)]
    : photos;
  const groups = categories
    .map((category) => ({
      ...category,
      images: images.filter(
        (photo) => (photo.category ?? "execution") === category.id,
      ),
    }))
    .filter((group) => group.images.length > 0);

  if (!groups.length && !video) return null;

  return (
    <section className="ue-section ue-inner-soft" aria-label="Project gallery">
      <div className="ue-container">
        <div className="ue-inner-head">
          <div>
            <p className="ue-eyebrow">Project gallery</p>
            <h2 className="ue-h2">A closer look at the work.</h2>
          </div>
        </div>
        {groups.length > 0 && (
          <Tabs.Root
            key={groups.map((group) => group.id).join(",")}
            defaultValue={groups[0].id}
          >
            <Tabs.List
              className="ue-gallery-tabs"
              aria-label="Photo categories"
            >
              {groups.map((group) => (
                <Tabs.Tab key={group.id} value={group.id}>
                  {group.label}{" "}
                  <span aria-hidden="true">{group.images.length}</span>
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {groups.map((group) => (
              <Tabs.Panel key={group.id} value={group.id}>
                <div className="ue-inner-gallery">
                  {group.images.map((photo) => (
                    <figure key={photo.src}>
                      <div className="ue-gallery-photo">
                        <Image
                          src={photo.src}
                          alt={photo.alt || name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                        />
                      </div>
                      <figcaption>
                        {photo.caption || photo.alt || name}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        )}
        {video && (
          <video
            className="ue-inner-video"
            controls
            playsInline
            preload="none"
            poster={overview?.src}
            aria-label={`${name} project video`}
          >
            <source src={video} type="video/mp4" />
            <a href={video}>Open project video</a>
          </video>
        )}
        <p className="ue-gallery-note">
          Project imagery may include site photographs and architectural
          visualisations.
        </p>
      </div>
    </section>
  );
}
