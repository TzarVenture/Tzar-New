import { seoCityMetadata, SeoCityRoute } from "@/legacy-src/data/seoCityRoute";

export const metadata = seoCityMetadata("dubai");

export default function SeoDubai() {
  return <SeoCityRoute city="dubai" />;
}
