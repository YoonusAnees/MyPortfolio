import React from "react";
import { playSound } from "../../utils/speechVoice";
import { ChevronUp } from "lucide-react";

export default function StoryHUD({
  scrollProgress = 0,
  activeChapter = 0,
  chapters = [],
  onJumpToChapter,
}) {
  const handleChapterClick = (id) => {
    playSound("warp");
    if (onJumpToChapter) onJumpToChapter(id);
  };

  const showBackToTop = scrollProgress > 0.12 && scrollProgress < 0.94;

  return (
    <>
      {/* Top Global Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-neutral-900/50 pointer-events-none">
        <div
          className="h-full bg-amber-400 origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})`,
          }}
        />
      </div>

      {/* Ultrawide-only Right-Edge Chapter Dots (prevents overlap at 1280px/1440px) */}
      <div className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3">
        {chapters.map((chapter, index) => {
          const isActive = activeChapter === index;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleChapterClick(chapter.id)}
              title={`0${index + 1}. ${chapter.title}`}
              className="group flex items-center justify-end gap-2.5 cursor-pointer"
            >
              <span className="pointer-events-none text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-neutral-900/95 border border-neutral-800 text-amber-300 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                {chapter.title}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2.5 h-6 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.55)]"
                    : "w-2 h-2 bg-neutral-600 group-hover:bg-neutral-300"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Single non-overlapping Back-to-Top button on mid-page scroll */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => {
            playSound("click");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          title="Return to top"
          aria-label="Return to top"
          className="fixed bottom-5 left-5 z-40 p-3 rounded-2xl bg-neutral-900/90 backdrop-blur-xl border border-neutral-700/80 text-neutral-300 hover:text-amber-300 hover:border-amber-400/50 transition-all duration-300 shadow-lg group cursor-pointer"
        >
          <ChevronUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </>
  );
}
