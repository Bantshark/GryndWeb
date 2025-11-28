import { motion } from 'motion/react';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  index: number;
}

export function ProcessStep({ number, title, description, index }: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative flex gap-6 items-start group"
    >
      {/* Number Badge */}
      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
        <span className="text-white font-bold text-xl">{number}</span>
      </div>
      
      {/* Content */}
      <div className="flex-1 pt-1">
        <h4 className="mb-2">{title}</h4>
        <p className="text-[var(--color-text-secondary)]">{description}</p>
      </div>
      
      {/* Connecting Line (not on last item) */}
      {index < 4 && (
        <div className="absolute left-8 top-20 w-0.5 h-12 bg-gradient-to-b from-[var(--color-primary)] to-transparent opacity-30"></div>
      )}
    </motion.div>
  );
}
