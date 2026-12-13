import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import StoryCard from "@/components/StoryCard";
import { STORIES } from "@/data/stories";

export const metadata: Metadata = {
  title: "Stories",
  description: "Athlete stories, championships, and the journey of Teqball Mumbai from Mumbai to the world.",
};

const PHOTO_STORIES = STORIES.filter((s) => s.image);
const NUMBER_STORIES = STORIES.filter((s) => !s.image);

export default function StoriesPage() {
  return (
    <>
      <PageHero crumb="Stories" title="Stories from the movement" sub="Athlete stories, championships, and the journey from Mumbai to the world." />
      <section className="section section--alt">
        <div className="container">
          {/* Photo stories lead as two large cards; number stories follow as a row of gradient tiles. */}
          <div className="stories-photos reveal-group">
            {PHOTO_STORIES.map((s) => <StoryCard key={s.title} s={s} variant="feature" />)}
          </div>
          <div className="stories-stats reveal-group">
            {NUMBER_STORIES.map((s) => <StoryCard key={s.title} s={s} variant="stat" />)}
          </div>
        </div>
      </section>
    </>
  );
}
