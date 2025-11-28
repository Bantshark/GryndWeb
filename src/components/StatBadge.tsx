import { motion } from 'motion/react';

interface StatBadgeProps {
  value: string;
  label: string;
  index: number;
}

export function StatBadge({ value, label, index }: StatBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
      className="text-center"
    >
      <div className="text-3xl font-bold text-[var(--color-primary)] mb-1">{value}</div>
      <div className="text-sm text-[var(--color-text-muted)] uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}
