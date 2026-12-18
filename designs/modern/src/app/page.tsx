import { EventBand } from "@/domains/home/EventBand";
import { HomeHero } from "@/domains/home/HomeHero";
import { HomeTiles } from "@/domains/home/HomeTiles";
import { StoryTeaser } from "@/domains/home/StoryTeaser";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTiles />
      <StoryTeaser />
      <EventBand />
    </>
  );
}
