import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Contact",
  "Contact Unique Engineers Limited for project enquiries, partnerships and general questions.",
  "/contact",
);

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
