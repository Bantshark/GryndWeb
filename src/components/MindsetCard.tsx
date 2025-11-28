import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface MindsetCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function MindsetCard({ icon: Icon, title, description, index }: MindsetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-[var(--color-bg-subtle)] rounded-2xl p-8 border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] transition-all duration-300 group"
    >
      <div className="mb-4 w-12 h-12 rounded-xl bg-white border border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-primary)] transition-colors">
        <Icon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      
      <h4 className="mb-3">{title}</h4>
      <p className="text-[var(--color-text-secondary)]">{description}</p>
    </motion.div>
  );
}
