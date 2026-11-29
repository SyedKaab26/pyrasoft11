import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

interface HeroSectionProps {
  onStartProject: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject }) => {
  return (
    <section id="hero" className="relative min-h-[640px] flex items-center justify-center pt-32 pb-20 px-6 md:px-12 overflow-hidden bg-transparent">
      {/* Soft, minimal ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-[1280px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] items-center gap-10 lg:gap-16">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg- text-slate-300 text-xs font-mono tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Open to Software &amp; Engineering Opportunities</span>
          </div>

          <div>
            <p className="text-sm sm:text-base font-mono text-[#e5b842] mb-3">Syed Muhammad Kaab</p>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08] max-w-4xl">
              Full-Stack Software Engineer
              <span className="block text-slate-300">&amp; A Petroleum Technology Student</span>
            </h1>
          </div>

          <p className="font-sans text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed font-normal">
            I combine disciplined analytical thinking with modern software development to build scalable digital experiences and solve practical, real-world problems.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-[#e5b842] font-semibold">01.</span>
              <span>Oil & Gas Engineer</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">&bull;</span>
            <div className="flex items-center gap-2">
              <span className="text-[#e5b842] font-semibold">02.</span>
              <span>PERN Stack Developer</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">&bull;</span>
            <div className="flex items-center gap-2">
              <span className="text-[#e5b842] font-semibold">03.</span>
              <span>AI Engineer</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">&bull;</span>
            <div className="flex items-center gap-2">
              <span className="text-[#e5b842] font-semibold">04.</span>
              <span>Content Writer</span>
            </div>
            <span className="text-slate-700 hidden sm:inline">&bull;</span>
            <div className="flex items-center gap-2">
              <span className="text-[#e5b842] font-semibold">05.</span>
              <span>App Developer</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
            <a
              id="btn-hero-view-portfolio"
              href="#portfolio"
              className="btn-primary px-6 py-3 font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>View Projects</span>
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </a>

            <button
              id="btn-hero-contact"
              onClick={onStartProject}
              className="btn-secondary px-6 py-3 font-medium text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Me</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs text-slate-400 group-hover:text-[#090b11]" />
            </button>
          </div>
        </div>

        <div className="mx-auto lg:mx-0 w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
          <img
            src="/assets/aistudio/Image.png"
            alt="Syed Muhammad Kaab"
            className="w-full aspect-[4/5] object-cover object-center rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </section>
  );
};
