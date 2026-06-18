import type { Track } from "../data/roadmap";
import TopicCard from "./TopicCard";

interface Props {
  track: Track;
}

export default function TrackSection({ track }: Props) {
  const accentColor = track.accentFrom;
  const totalTopics = track.phases.reduce((a, p) => a + p.topics.length, 0);
  const totalResources = track.phases.reduce(
    (a, p) => a + p.topics.reduce((b, t) => b + t.resources.length, 0),
    0
  );

  return (
    <section
      id={track.id}
      className="relative py-24 px-4 sm:px-6 scroll-mt-16"
      style={{
        background: `radial-gradient(ellipse 70% 40% at 50% 0%, ${track.bgGlow}, transparent 70%)`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{track.icon}</span>
            <div
              className="h-px flex-1 max-w-xs"
              style={{
                background: `linear-gradient(to right, ${accentColor}50, transparent)`,
              }}
            />
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            <span
              style={{
                background: `linear-gradient(135deg, ${track.accentTo}, ${track.accentFrom})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {track.title}
            </span>
          </h2>

          <p className="text-lg text-gray-500 mb-2 font-medium">{track.tagline}</p>
          <p className="text-base text-gray-400 max-w-3xl leading-relaxed">{track.description}</p>

          {/* Track stats */}
          <div className="flex flex-wrap gap-4 mt-6">
            {[
              { label: "Phases", value: track.phases.length },
              { label: "Topics", value: totalTopics },
              { label: "Resources", value: `${totalResources}+` },
              { label: "Hours", value: `~${track.totalHours}h` },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900/60 border border-gray-800/60 text-sm"
              >
                <span className="font-bold text-white">{s.value}</span>
                <span className="text-gray-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Phases */}
        <div className="space-y-16">
          {track.phases.map((phase) => (
            <div key={phase.id} className="relative">
              {/* Phase header */}
              <div className="flex items-start gap-4 mb-8">
                {/* Phase number circle */}
                <div
                  className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white border-2"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}30, ${track.accentTo}20)`,
                    borderColor: `${accentColor}50`,
                  }}
                >
                  {String(phase.number).padStart(2, "0")}
                </div>

                <div className="pt-1">
                  <div className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-1">
                    Phase {phase.number}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-100 mb-1">{phase.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{phase.description}</p>
                </div>
              </div>

              {/* Topics grid */}
              <div className="ml-16 space-y-3">
                {phase.topics.map((topic, i) => (
                  <TopicCard
                    key={topic.id}
                    topic={topic}
                    accentColor={accentColor}
                    index={i}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(to right, transparent, ${accentColor}30, transparent)`,
        }}
      />
    </section>
  );
}
