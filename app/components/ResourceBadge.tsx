import type { Resource, ResourceType } from "../data/roadmap";

const typeConfig: Record<
  ResourceType,
  { label: string; color: string; bg: string; icon: string }
> = {
  docs: {
    label: "Docs",
    color: "text-blue-400",
    bg: "bg-blue-950/60 border-blue-800/50",
    icon: "📄",
  },
  article: {
    label: "Article",
    color: "text-green-400",
    bg: "bg-green-950/60 border-green-800/50",
    icon: "📝",
  },
  paper: {
    label: "Paper",
    color: "text-orange-400",
    bg: "bg-orange-950/60 border-orange-800/50",
    icon: "📊",
  },
  video: {
    label: "Video",
    color: "text-red-400",
    bg: "bg-red-950/60 border-red-800/50",
    icon: "▶",
  },
  course: {
    label: "Course",
    color: "text-yellow-400",
    bg: "bg-yellow-950/60 border-yellow-800/50",
    icon: "🎓",
  },
  github: {
    label: "GitHub",
    color: "text-gray-300",
    bg: "bg-gray-800/60 border-gray-700/50",
    icon: "⬡",
  },
  medium: {
    label: "Medium",
    color: "text-teal-400",
    bg: "bg-teal-950/60 border-teal-800/50",
    icon: "✦",
  },
  book: {
    label: "Book",
    color: "text-purple-400",
    bg: "bg-purple-950/60 border-purple-800/50",
    icon: "📚",
  },
};

interface Props {
  resource: Resource;
}

export default function ResourceBadge({ resource }: Props) {
  const cfg = typeConfig[resource.type] ?? typeConfig.article;

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`resource-link flex items-start gap-2.5 p-3 rounded-lg border text-left transition-all hover:scale-[1.01] ${cfg.bg}`}
    >
      <span className="text-base mt-0.5 shrink-0">{cfg.icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold mb-0.5 flex items-center gap-1.5">
          <span className={cfg.color}>{cfg.label}</span>
          {resource.source && (
            <span className="text-gray-600">· {resource.source}</span>
          )}
        </div>
        <p className="text-sm text-gray-300 leading-snug line-clamp-2">
          {resource.title}
        </p>
      </div>
      <svg className="w-3.5 h-3.5 text-gray-600 shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}
