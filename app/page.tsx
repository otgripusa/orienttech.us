import { Hero, Credibility, Heritage } from "./home/introduction";
import { SectionMotion } from "./components/section-motion";
import { Timeline } from "./home/timeline";
import { Markets } from "./home/markets";
import { Businesses } from "./home/businesses";
import { Expansion, Sourcing, Leadership } from "./home/strategy";
import { Platforms } from "./home/platforms";
import { Partnerships, Newsroom, CallToAction } from "./home/partnerships";
import { pageMetadata, StructuredData } from "./seo";

export const metadata = pageMetadata("home");

export default function Home() {
  return (
    <main id="top" className="flex-1">
      <StructuredData page="home" />
      <Hero />
      <Credibility />
      <Heritage />
      <Timeline />
      <Markets />
      <Businesses />
      <Expansion />
      <Platforms />
      <Sourcing />
      <Leadership />
      <Partnerships />
      <Newsroom />
      <CallToAction />
      <SectionMotion />
    </main>
  );
}
