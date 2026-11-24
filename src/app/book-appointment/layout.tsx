import { createMetadata, pageSEO } from "@/lib/seo";

export const metadata = createMetadata("/book-appointment", pageSEO["/book-appointment"]);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
