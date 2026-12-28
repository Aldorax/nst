import { projects } from "../content";
import { PageHero, ClosingNote } from "../shared";
import { WorkGallery } from "../gallery";
import { pageMetadata } from "../meta";
export const metadata = pageMetadata(
  "Selected work",
  "Explore NST’s selected websites, product interfaces, redesigns, and editorial experiences.",
  "/work",
);
export default function WorkPage() {
  return (
    <main id="main" className="inner-page">
      <PageHero
        label={`Portfolio / ${projects.length} projects`}
        title="Selected work"
        text="Explore our websites, mobile products, interfaces and editorial projects."
      />
      <WorkGallery />
      <ClosingNote title="Make your project the next conversation." />
    </main>
  );
}
