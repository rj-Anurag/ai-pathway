import { roadmapData } from "../data/roadmap";

export default function TrackOverview() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-gray-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Three Mastery Tracks</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Follow each track sequentially or jump to the topics most relevant to your current goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmapData.map((track) => {
            const totalTopics = track.phases.reduce((a, p) => a + p.topics.length, 0);
            const totalResources = track.phases.reduce(
              (a, p) => a + p.topics.reduce((b, t) => b + t.resources.length, 0),
              0
            );

            return (
              <a
                key={track.id}
                href={`#${track.id}`}
                className={`group relative p-6 rounded-2xl bg-gray-900/70 border ${track.borderColor} transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1`}
                style={{
                  background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${track.bgGlow}, transparent 60%), #111827aa`,
                }}
              >
                <div className="text-3xl mb-4">{track.icon}</div>

                <h3
                  className="text-xl font-bold mb-2"
                  style={{
                    background: `linear-gradient(135deg, ${track.accentTo}, ${track.accentFrom})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {track.title}
                </h3>

                <p className="text-sm text-gray-500 mb-1 font-medium">{track.tagline}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">
                  {track.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-800/80 text-gray-400 border border-gray-700/50">
                    {track.phases.length} Phases
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-800/80 text-gray-400 border border-gray-700/50">
                    {totalTopics} Topics
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-800/80 text-gray-400 border border-gray-700/50">
                    {totalResources}+ Resources
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: track.accentTo }}>
                  <span>Explore Track</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
