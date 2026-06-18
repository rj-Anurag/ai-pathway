export default function Footer() {
  return (
    <footer className="border-t border-gray-800/60 bg-gray-950 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-xl font-bold mb-3">
              <span className="gradient-text-purple">AI</span>
              <span className="text-gray-100"> Mastery</span>
              <span className="text-gray-400"> Roadmap</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
              A structured, production-grade curriculum for Generative AI, Agentic AI, and Context
              Engineering. All resource links point to official documentation, research papers, and
              expert articles.
            </p>
          </div>

          {/* Tracks */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-4">Tracks</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Generative AI", href: "#gen-ai", color: "hover:text-purple-400" },
                { label: "Agentic AI", href: "#agentic-ai", color: "hover:text-blue-400" },
                { label: "Context Engineering", href: "#context-engineering", color: "hover:text-cyan-400" },
                { label: "Resource Hub", href: "#resources", color: "hover:text-gray-300" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={`text-sm text-gray-500 transition-colors ${l.color}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-600 mb-4">Key Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Anthropic Docs", url: "https://docs.anthropic.com" },
                { label: "OpenAI Docs", url: "https://platform.openai.com/docs" },
                { label: "Hugging Face", url: "https://huggingface.co" },
                { label: "LangChain Docs", url: "https://python.langchain.com" },
                { label: "arXiv CS.AI", url: "https://arxiv.org/list/cs.AI/recent" },
              ].map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} AI Mastery Roadmap. Built with Next.js & Tailwind CSS.</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Updated June 2025 · 200+ curated resources
          </span>
        </div>
      </div>
    </footer>
  );
}
