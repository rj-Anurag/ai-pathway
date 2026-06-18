import { roadmapData } from "../data/roadmap";

const stats = [
  { value: "3", label: "Learning Tracks" },
  { value: "18", label: "Phases" },
  { value: "50+", label: "Topics" },
  { value: "200+", label: "Curated Resources" },
];

export default function Hero() {
  const totalHours = roadmapData.reduce((acc, t) => acc + t.totalHours, 0);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-gradient pt-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-3/4 left-1/2 w-72 h-72 bg-cyan-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-800/60 border border-gray-700/60 text-sm text-gray-400 mb-8">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Updated · June 2025 · Production-Grade Curriculum
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
          <span className="text-white">AI Mastery</span>
          <br />
          <span className="gradient-text-purple">Roadmap</span>
        </h1>

        {/* Sub headline */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-4 leading-relaxed">
          A structured, production-grade curriculum for mastering
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-10 text-base sm:text-lg font-semibold">
          <span className="gradient-text-purple">Generative AI</span>
          <span className="text-gray-600">·</span>
          <span className="gradient-text-blue">Agentic AI</span>
          <span className="text-gray-600">·</span>
          <span className="gradient-text-cyan">Context Engineering</span>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <a
            href="#gen-ai"
            className="px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-700 to-blue-700 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-purple-900/30"
          >
            Start Learning →
          </a>
          <a
            href="#resources"
            className="px-7 py-3.5 text-sm font-semibold text-gray-300 bg-gray-800/60 border border-gray-700/60 rounded-xl hover:bg-gray-800 hover:text-white active:scale-95 transition-all"
          >
            Browse Resources
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-gray-900/60 border border-gray-800/60 rounded-2xl p-5 text-center"
            >
              <div className="text-3xl font-extrabold text-white mb-1">{s.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Total hours */}
        <p className="mt-6 text-sm text-gray-600">
          ~{totalHours} hours of structured learning content
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
