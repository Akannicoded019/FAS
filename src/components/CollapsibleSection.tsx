import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function CollapsibleSection({ title, icon, children, defaultOpen = false }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 sm:px-6 py-4 text-left hover:bg-ink-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-3">
          {icon && <span className="text-gold-500 flex-shrink-0">{icon}</span>}
          <h3 className="font-serif text-lg font-semibold text-ink-900">{title}</h3>
        </span>
        <ChevronDown
          size={20}
          className={`text-ink-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="px-4 sm:px-6 pb-5 text-ink-600 leading-relaxed text-sm sm:text-base whitespace-pre-line">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
