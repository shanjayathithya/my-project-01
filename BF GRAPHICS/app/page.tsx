import { JsonLd } from "@/components/seo/json-ld";
import { HomePage } from "@/components/sections/home-page";

export default function Page() {
  return (
    <>
      <JsonLd />
      <HomePage />
    </>
  );
}
