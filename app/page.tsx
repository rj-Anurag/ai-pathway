import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackOverview from "./components/TrackOverview";
import TrackSection from "./components/TrackSection";
import ResourceHub from "./components/ResourceHub";
import Footer from "./components/Footer";
import { roadmapData } from "./data/roadmap";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gray-950">
      <Navbar />
      <Hero />
      <TrackOverview />

      {roadmapData.map((track) => (
        <TrackSection key={track.id} track={track} />
      ))}

      <ResourceHub />
      <Footer />
    </main>
  );
}
