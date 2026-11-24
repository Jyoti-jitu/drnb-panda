import { createMetadata, pageSEO } from "@/lib/seo";

export const metadata = createMetadata("/contact", pageSEO["/contact"]);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
