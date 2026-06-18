import { roadmapData, type Resource } from "../data/roadmap";

const typeIcon: Record<string, string> = {
  docs: "📄",
  article: "📝",
  paper: "📊",
  video: "▶",
  course: "🎓",
  github: "⬡",
  medium: "✦",
  book: "📚",
};

const typeColor: Record<string, string> = {
  docs: "text-blue-400 bg-blue-950/40 border-blue-800/40",
  article: "text-green-400 bg-green-950/40 border-green-800/40",
  paper: "text-orange-400 bg-orange-950/40 border-orange-800/40",
  video: "text-red-400 bg-red-950/40 border-red-800/40",
  course: "text-yellow-400 bg-yellow-950/40 border-yellow-800/40",
  github: "text-gray-300 bg-gray-800/40 border-gray-700/40",
  medium: "text-teal-400 bg-teal-950/40 border-teal-800/40",
  book: "text-purple-400 bg-purple-950/40 border-purple-800/40",
};

interface FlatResource extends Resource {
  track: string;
  topic: string;
}

function collectAllResources(): FlatResource[] {
  const result: FlatResource[] = [];
  for (const track of roadmapData) {
    for (const phase of track.phases) {
      for (const topic of phase.topics) {
        for (const res of topic.resources) {
          result.push({ ...res, track: track.title, topic: topic.title });
        }
      }
    }
  }
  return result;
}

const ALL_RESOURCES = collectAllResources();

const RESOURCE_TYPES = ["all", "paper", "course", "video", "medium", "docs", "github", "book", "article"];

const FEATURED_SOURCES = [
  { name: "arXiv Papers", url: "https://arxiv.org", icon: "📊", desc: "Foundational research papers" },
  { name: "Hugging Face", url: "https://huggingface.co", icon: "🤗", desc: "Models, datasets & courses" },
  { name: "Anthropic Docs", url: "https://docs.anthropic.com", icon: "📄", desc: "Claude & prompt engineering" },
  { name: "OpenAI Docs", url: "https://platform.openai.com/docs", icon: "📄", desc: "GPT-4, function calling, embeddings" },
  { name: "LangChain Docs", url: "https://python.langchain.com/docs", icon: "🔗", desc: "Agents, chains & RAG" },
  { name: "Towards Data Science", url: "https://towardsdatascience.com", icon: "✦", desc: "Practical ML articles" },
  { name: "Lilian Weng's Blog", url: "https://lilianweng.github.io", icon: "📝", desc: "Deep technical AI posts" },
  { name: "Jay Alammar's Blog", url: "https://jalammar.github.io", icon: "📝", desc: "Visual AI explanations" },
  { name: "Prompting Guide", url: "https://www.promptingguide.ai", icon: "⚙️", desc: "Prompt engineering techniques" },
  { name: "OpenAI Cookbook", url: "https://cookbook.openai.com", icon: "⬡", desc: "Practical code examples" },
  { name: "Google AI Dev", url: "https://ai.google.dev", icon: "📄", desc: "Gemini & Google AI APIs" },
  { name: "fast.ai", url: "https://course.fast.ai", icon: "🎓", desc: "Top-down practical DL course" },
];

export default function ResourceHub() {
  const typeCounts: Record<string, number> = { all: ALL_RESOURCES.length };
  for (const r of ALL_RESOURCES) {
    typeCounts[r.type] = (typeCounts[r.type] ?? 0) + 1;
  }

  return (
    <section id="resources" className="py-24 px-4 sm:px-6 bg-gray-900/20 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-gray-600 font-semibold mb-3 block">
            Learning Library
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Resource Hub
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
            {ALL_RESOURCES.length}+ hand-picked resources from arXiv papers to Medium articles,
            official documentation, YouTube videos, and GitHub repositories.
          </p>
        </div>

        {/* Resource type breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-12">
          {RESOURCE_TYPES.filter((t) => t !== "all").map((type) => (
            <div
              key={type}
              className={`p-3 rounded-xl border text-center ${typeColor[type] ?? "text-gray-400 bg-gray-800/40 border-gray-700/40"}`}
            >
              <div className="text-lg mb-1">{typeIcon[type] ?? "📌"}</div>
              <div className="text-xs font-bold">{typeCounts[type] ?? 0}</div>
              <div className="text-xs opacity-70 capitalize">{type}</div>
            </div>
          ))}
        </div>

        {/* Featured sources */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-gray-200 mb-5">Featured Sources</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {FEATURED_SOURCES.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 p-4 rounded-xl bg-gray-900/70 border border-gray-800/60 hover:border-gray-700 hover:bg-gray-800/60 transition-all"
              >
                <span className="text-xl shrink-0">{src.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                    {src.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5 leading-snug">{src.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Quick-access by track */}
        <div>
          <h3 className="text-lg font-bold text-gray-200 mb-5">Resources by Track</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roadmapData.map((track) => {
              const trackResources = ALL_RESOURCES.filter((r) => r.track === track.title);
              const shown = trackResources.slice(0, 6);

              return (
                <div
                  key={track.id}
                  className="rounded-2xl bg-gray-900/60 border border-gray-800/60 overflow-hidden"
                >
                  <div
                    className="px-5 py-4 border-b border-gray-800/60 flex items-center gap-3"
                    style={{
                      background: `linear-gradient(135deg, ${track.bgGlow}, transparent)`,
                    }}
                  >
                    <span className="text-xl">{track.icon}</span>
                    <div>
                      <h4
                        className="text-sm font-bold"
                        style={{
                          background: `linear-gradient(135deg, ${track.accentTo}, ${track.accentFrom})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {track.title}
                      </h4>
                      <p className="text-xs text-gray-600">{trackResources.length} resources</p>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    {shown.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-200 transition-colors py-1"
                      >
                        <span>{typeIcon[res.type] ?? "📌"}</span>
                        <span className="line-clamp-1">{res.title}</span>
                      </a>
                    ))}
                    {trackResources.length > 6 && (
                      <a
                        href={`#${track.id}`}
                        className="block text-xs font-medium mt-2 pt-2 border-t border-gray-800/60 text-center"
                        style={{ color: track.accentTo }}
                      >
                        View all {trackResources.length} resources →
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
