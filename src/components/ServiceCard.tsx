import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function ServiceCard({ icon: Icon, title, description, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white border border-[var(--color-border)] rounded-2xl p-8 hover:border-[var(--color-primary)] transition-all duration-300 hover:shadow-lg"
    >
      <div className="mb-6 w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center">
        <Icon className="w-7 h-7 text-white" />
      </div>
      
      <h3 className="mb-4">{title}</h3>
      <p className="text-[var(--color-text-secondary)]">{description}</p>
      
      {/* Subtle hover glow effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl bg-[var(--color-accent-glow)]"></div>
    </motion.div>
  );
}
