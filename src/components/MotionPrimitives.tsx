import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-gradient-to-r from-[#1D4ED8] via-[#0EA5E9] to-[#0B1120]"
    />
  );
}

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
  roundedClass?: string;
}

export function TiltSurface({
  children,
  className = '',
  maxTilt = 4,
  glowColor = 'rgba(37, 99, 235, 0.14)',
  roundedClass = 'rounded-2xl',
}: TiltSurfaceProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const [hovered, setHovered] = useState(false);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${sheenX} ${sheenY}, ${glowColor}, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (!prefersReducedMotion) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`relative h-full w-full overflow-hidden ${roundedClass} transition-shadow duration-200 hover:shadow-[0_18px_40px_-20px_rgba(14,23,34,0.25)]`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className={`pointer-events-none absolute inset-0 z-10 ${roundedClass}`}
        />
      </motion.div>
    </div>
  );
}

interface AnimatedMetricValueProps {
  value: string;
  durationMs?: number;
}

export function AnimatedMetricValue({ value, durationMs = 950 }: AnimatedMetricValueProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    const numberMatches = [...value.matchAll(/\d+/g)];
    if (numberMatches.length === 0) return;

    const targets = numberMatches.map((m) => Number(m[0]));
    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      let cursor = 0;
      let rebuilt = '';
      numberMatches.forEach((match, idx) => {
        const index = match.index ?? 0;
        rebuilt += value.slice(cursor, index);
        const currentNum = Math.round(targets[idx] * eased);
        rebuilt += String(currentNum);
        cursor = index + match[0].length;
      });
      rebuilt += value.slice(cursor);

      setDisplayValue(rebuilt);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [durationMs, isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
}: EditorialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const marqueeItems = [
  'Banking & Corporate Finance',
  'Institutional Accreditation',
  'Doctoral Research Supervision',
  'Direct Taxation & Accounting',
  'Wealth-Tech & Financial Literacy',
  'Executive Management Education',
];

export function EditorialMarquee() {
  return (
    <div
      aria-hidden="true"
      className="group relative overflow-hidden border-y border-[#0B1120]/10 bg-[#E6EBF3]/65 py-3.5"
    >
      <div className="flex w-max animate-editorial-marquee items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.16em] uppercase text-[#526071]">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="text-[#0284C7]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function MobileScrollToTop() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#0B1120]/95 text-[#F8FAFC] shadow-[0_12px_28px_-8px_rgba(11,17,32,0.55)] backdrop-blur-sm transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 md:hidden cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
