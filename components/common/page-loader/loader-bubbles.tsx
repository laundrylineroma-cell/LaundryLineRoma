import { motion } from 'framer-motion';

const BUBBLES = [
  { size: 8, left: '12%', delay: 0, duration: 4.2 },
  { size: 12, left: '28%', delay: 0.6, duration: 5.1 },
  { size: 6, left: '44%', delay: 1.1, duration: 3.8 },
  { size: 10, left: '62%', delay: 0.3, duration: 4.6 },
  { size: 7, left: '78%', delay: 0.9, duration: 5.4 },
  { size: 9, left: '88%', delay: 1.4, duration: 4.1 },
];

export function LoaderBubbles() {
  return (
    <>
      {BUBBLES.map((bubble, index) => (
        <motion.span
          key={index}
          className="absolute bottom-0 rounded-full bg-blue-400/30 blur-[1px] pointer-events-none"
          style={{
            left: bubble.left,
            width: bubble.size,
            height: bubble.size,
          }}
          animate={{
            y: [0, -520],
            opacity: [0, 0.85, 0],
            scale: [0.6, 1, 0.8],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </>
  );
}
