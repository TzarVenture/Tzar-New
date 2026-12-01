import { seoCityMetadata, SeoCityRoute } from "@/legacy-src/data/seoCityRoute";

export const metadata = seoCityMetadata("mumbai");

export default function SeoMumbai() {
  return <SeoCityRoute city="mumbai" />;
}
