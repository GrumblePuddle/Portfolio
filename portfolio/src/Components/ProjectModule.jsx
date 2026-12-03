import { createPortal } from "react-dom";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const ProjectModule = ({
  pTitle,
  pOverView,
  pTechnicalChallenges,
  pSolution,
  pTags,
  pVideo,
  pImages = [],
  onClick,
}) => {
  const [imageIndex, setImageIndex] = useState(0);

  const hasMedia = !!pVideo || pImages.length > 0;

  const nextImage = () => {
    setImageIndex((prev) => (prev + 1) % pImages.length);
  };

  const previousImage = () => {
    setImageIndex((prev) => (prev - 1 + pImages.length) % pImages.length);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={pTitle}
        className="relative w-full max-w-6xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111217] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold">{pTitle}</h2>
            <p className="mt-1 text-sm text-gray-500">Project overview</p>
          </div>

          <button
            onClick={onClick}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={24} />
          </button>
        </header>

        {/* Content */}
        <div
          className={`grid gap-8 p-6 ${
            hasMedia ? "lg:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {/* Media section */}
          {hasMedia && (
            <div className="flex min-w-0 flex-col gap-4">
              {/* Video */}
              {pVideo && (
                <video
                  src={pVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  onLoadedMetadata={(e) => {
                    e.currentTarget.playbackRate = 2;
                  }}
                  className="w-full rounded-xl border border-white/10"
                />
              )}

              {/* Image gallery */}
              {pImages.length > 0 && (
                <div>
                  <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-xl bg-black/20">
                    <img
                      src={pImages[imageIndex]}
                      alt={`${pTitle} screenshot ${imageIndex + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {pImages.length > 1 && (
                    <div className="mt-4 flex items-center justify-center gap-6">
                      <button
                        onClick={previousImage}
                        aria-label="Previous image"
                        className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                      >
                        <ChevronLeft size={22} />
                      </button>

                      <span className="text-sm text-gray-400">
                        {imageIndex + 1} / {pImages.length}
                      </span>

                      <button
                        onClick={nextImage}
                        aria-label="Next image"
                        className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                      >
                        <ChevronRight size={22} />
                      </button>
                    </div>
                  )}

                  {/* Image thumbnails */}
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {pImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setImageIndex(index)}
                        aria-label={`Show image ${index + 1}`}
                        aria-pressed={imageIndex === index}
                        className={`overflow-hidden rounded-lg border-2 transition-all ${
                          imageIndex === index
                            ? "border-violet-500 opacity-100"
                            : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={image}
                          alt=""
                          className="h-16 w-16 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Project information */}
          <div className="flex flex-col gap-6">
            <section>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
                Overview
              </h3>
              <p className="leading-relaxed text-gray-300">{pOverView}</p>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
                Technical Challenge
              </h3>
              <p className="leading-relaxed text-gray-300">
                {pTechnicalChallenges}
              </p>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
                Solution
              </h3>
              <p className="leading-relaxed text-gray-300">{pSolution}</p>
            </section>

            <section className="border-t border-white/10 pt-5">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
                Technologies
              </h3>

              <div className="flex flex-wrap gap-2">
                {pTags.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ProjectModule;
