"use client";

import { useState } from "react";
import type { Topic, Difficulty } from "../data/roadmap";
import ResourceBadge from "./ResourceBadge";

const difficultyConfig: Record<
  Difficulty,
  { label: string; color: string; dot: string }
> = {
  beginner: {
    label: "Beginner",
    color: "text-green-400 bg-green-950/60 border-green-800/50",
    dot: "bg-green-400",
  },
  intermediate: {
    label: "Intermediate",
    color: "text-yellow-400 bg-yellow-950/60 border-yellow-800/50",
    dot: "bg-yellow-400",
  },
  advanced: {
    label: "Advanced",
    color: "text-orange-400 bg-orange-950/60 border-orange-800/50",
    dot: "bg-orange-400",
  },
  expert: {
    label: "Expert",
    color: "text-red-400 bg-red-950/60 border-red-800/50",
    dot: "bg-red-400",
  },
};

interface Props {
  topic: Topic;
  accentColor: string;
  index: number;
}

export default function TopicCard({ topic, accentColor, index }: Props) {
  const [expanded, setExpanded] = useState(false);
  const diff = difficultyConfig[topic.difficulty];

  return (
    <div
      className="bg-gray-900/60 border border-gray-800/60 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gray-700/80"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Card header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-5 flex items-start gap-4 hover:bg-gray-800/30 transition-colors"
      >
        {/* Accent number */}
        <span
          className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white mt-0.5"
          style={{ background: `${accentColor}33`, border: `1px solid ${accentColor}55` }}
        >
          {index + 1}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h4 className="text-base font-semibold text-gray-100">{topic.title}</h4>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${diff.color}`}>
              {diff.label}
            </span>
            <span className="text-xs text-gray-500">{topic.estimatedHours}h</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{topic.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {topic.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="tag-pill text-xs px-2 py-0.5 rounded-md bg-gray-800/80 text-gray-500 border border-gray-700/50"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Expand icon */}
        <svg
          className={`w-5 h-5 text-gray-500 shrink-0 mt-1 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-gray-800/60 p-5 space-y-5">
          {/* Subtopics */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
              What you&apos;ll learn
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {topic.subtopics.map((sub) => (
                <div key={sub} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: accentColor }} />
                  {sub}
                </div>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
              Curated Resources ({topic.resources.length})
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {topic.resources.map((res, i) => (
                <ResourceBadge key={i} resource={res} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
