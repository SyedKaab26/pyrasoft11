import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { motion, useInView } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const easeCurve = [0.22, 1, 0.36, 1] as const;

  const education = [
    {
      degree: 'BS in Petroleum Technology',
      institution: 'University of Karachi',
    },
    {
      degree: 'Advanced Diploma in Software Engineering (ADSE)',
      institution: 'Aptech',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 bg-transparent relative border-t border-white/10 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          className="mb-12 pb-6 border-b border-white/10"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: easeCurve }}
        >
          <div className="text-xs font-mono tracking-wider text-[#e5b842] uppercase mb-2">
            About Me
          </div>
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Where technical depth meets practical innovation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] gap-6">
          <motion.div
            className="glass-panel p-6 sm:p-8 rounded-xl"
            initial={{ opacity: 0, y: 35, rotateX: 8, scale: 0.98 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotateX: 0, scale: 1 }
                : { opacity: 0, y: 35, rotateX: 8, scale: 0.98 }
            }
            transition={{ duration: 0.85, delay: 0.15, ease: easeCurve }}
            style={{ transformOrigin: 'bottom center' }}
          >
            <p className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed">
              I am Syed Muhammad Kaab, a multidisciplinary professional bridging software engineering and petroleum technology. My education has equipped me with structured analytical thinking, data-driven problem-solving, and a strong understanding of technical systems.
            </p>
            <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed mt-5">
              Through Aptech&apos;s Advanced Diploma in Software Engineering, I developed modern development skills to design responsive, scalable applications. Combined with my BS in Petroleum Technology from the University of Karachi, this background helps me approach software projects with precision, adaptability, and a focus on meaningful outcomes.
            </p>
          </motion.div>

          <motion.div
            className="glass-panel p-6 sm:p-8 rounded-xl"
            initial={{ opacity: 0, y: 35, rotateX: 8, scale: 0.98 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, rotateX: 0, scale: 1 }
                : { opacity: 0, y: 35, rotateX: 8, scale: 0.98 }
            }
            transition={{ duration: 0.85, delay: 0.3, ease: easeCurve }}
            style={{ transformOrigin: 'bottom center' }}
          >
            <div className="flex items-center gap-3 pb-5 mb-2 border-b border-white/10">
              <div className="w-9 h-9 rounded-lg bg-[#141926] border border-white/10 flex items-center justify-center">
                <FontAwesomeIcon icon={faGraduationCap} className="text-sm text-[#e5b842]" />
              </div>
              <h3 className="font-headline text-lg font-bold text-white">Education</h3>
            </div>

            <div className="divide-y divide-white/10">
              {education.map((item, index) => (
                <motion.div
                  key={item.degree}
                  className="py-5 flex gap-4 first:pt-4 last:pb-0"
                  initial={{ opacity: 0, x: -12 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.45 + index * 0.15,
                    ease: easeCurve,
                  }}
                >
                  <span className="text-[#e5b842] font-mono text-xs font-semibold pt-1">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-headline text-base font-bold text-white leading-snug">
                      {item.degree}
                    </h4>
                    <p className="text-sm text-slate-400 mt-1">{item.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
