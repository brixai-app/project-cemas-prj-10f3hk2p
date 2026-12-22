import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Filter, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChannelName, FilterState, OpStudy, StudyCategory } from '@/types';

export interface OpStudyListProps {
  studies?: OpStudy[];
  filters?: FilterState;
  onFiltersChange?: (filters: FilterState) => void;
  onSelectStudy?: (study: OpStudy) => void;
  className?: string;
}

const categories: StudyCategory[] = ['All', 'Branding', 'UI/UX', 'Development', 'Motion', 'Print'];
const channels: Array<ChannelName | 'All'> = ['All', 'Cyan', 'Magenta', 'Yellow', 'Key'];

function matchesQuery(study: OpStudy, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [study.title, study.summary, study.description, study.category, study.year.toString(), ...(study.metrics ?? [])]
    .join(' ')
    .toLowerCase()
    .includes(q);
}

export function OpStudyList({
  studies = [],
  filters = { category: 'All', query: '', channel: 'All' },
  onFiltersChange = () => undefined,
  onSelectStudy = () => undefined,
  className = '',
}: OpStudyListProps) {
  const [expandedId, setExpandedId] = useState<string>('');

  const visibleStudies = useMemo(() => {
    return (studies ?? []).filter((study) => {
      const categoryMatch = filters?.category === 'All' || study.category === filters?.category;
      const channelMatch = filters?.channel === 'All' || (study.channels ?? []).includes(filters?.channel as ChannelName);
      const queryMatch = matchesQuery(study, filters?.query ?? '');
      return categoryMatch && channelMatch && queryMatch;
    });
  }, [studies, filters]);

  const updateFilters = (patch: Partial<FilterState>) => {
    onFiltersChange({
      category: filters?.category ?? 'All',
      query: filters?.query ?? '',
      channel: filters?.channel ?? 'All',
      ...patch,
    });
  };

  return (
    <section className={cn('border border-black bg-[#F9F9F9] text-black', className)}>
      <div className="flex flex-col gap-4 border-b border-black p-4 md:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#555555]">Archive index</p>
            <h2 className="font-['Space_Grotesk'] text-2xl uppercase tracking-[-0.04em] md:text-3xl">
              Op studies
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-none border border-black bg-white px-3 py-2">
            <Search className="h-4 w-4" />
            <input
              value={filters?.query ?? ''}
              onChange={(e) => updateFilters({ query: e.target.value })}
              placeholder="Search studies"
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#555555]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#555555]">
            <Filter className="h-3.5 w-3.5" />
            <span>Category</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => updateFilters({ category })}
                className={cn(
                  'border border-black px-3 py-2 text-xs uppercase tracking-[0.18em] transition-colors',
                  filters?.category === category ? 'bg-[#00B7EB] text-black' : 'bg-white text-black hover:bg-black hover:text-white'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#555555]">
            <span>Channel</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {channels.map((channel) => (
              <button
                key={channel}
                type="button"
                onClick={() => updateFilters({ channel })}
                className={cn(
                  'border border-black px-3 py-2 text-xs uppercase tracking-[0.18em] transition-colors',
                  filters?.channel === channel ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#00B7EB]'
                )}
              >
                {channel}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="divide-y divide-black">
        {visibleStudies.map((study) => {
          const expanded = expandedId === study.id;
          return (
            <div key={study.id} className="bg-[#F9F9F9]">
              <button
                type="button"
                onClick={() => {
                  setExpandedId(expanded ? '' : study.id);
                  onSelectStudy(study);
                }}
                className="group flex w-full items-start gap-4 p-4 text-left transition-colors hover:bg-white md:p-5"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-['Space_Grotesk'] text-lg uppercase tracking-[-0.03em]">{study.title}</span>
                    {study.featured ? (
                      <span className="inline-flex items-center gap-1 border border-black px-2 py-1 text-[10px] uppercase tracking-[0.25em]">
                        <CheckCircle2 className="h-3 w-3" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <p className="max-w-3xl text-sm leading-6 text-[#555555]">{study.summary}</p>
                </div>

                <div className="hidden shrink-0 flex-col items-end gap-1 text-right md:flex">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#555555]">{study.category}</span>
                  <span className="text-sm">{study.year}</span>
                </div>

                <ArrowRight className={cn('mt-1 h-4 w-4 shrink-0 transition-transform', expanded && 'rotate-90')} />
              </button>

              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-4 border-t border-black p-4 md:grid-cols-[1.2fr_0.8fr] md:p-5">
                      <div className="space-y-4">
                        <div className="aspect-[16/10] overflow-hidden border border-black bg-white">
                          <img
                            src={study.image}
                            alt={study.title}
                            crossOrigin="anonymous"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <p className="max-w-3xl text-sm leading-6 text-black">{study.description}</p>
                      </div>

                      <div className="flex flex-col gap-4">
                        <div className="border border-black bg-white p-4">
                          <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#555555]">Metadata</p>
                          <div className="grid gap-2 text-sm">
                            <div className="flex items-start justify-between gap-3">
                              <span className="text-[#555555]">Year</span>
                              <span>{study.year}</span>
                            </div>
                            <div className="flex items-start justify-between gap-3">
                              <span className="text-[#555555]">Category</span>
                              <span>{study.category}</span>
                            </div>
                            <div className="flex items-start justify-between gap-3">
                              <span className="text-[#555555]">Channels</span>
                              <span className="text-right">{(study.channels ?? []).join(', ')}</span>
                            </div>
                          </div>
                        </div>

                        <div className="border border-black bg-[#222222] p-4 text-white">
                          <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#00B7EB]">Metrics</p>
                          <ul className="space-y-2">
                            {(study.metrics ?? []).map((metric) => (
                              <li key={metric} className="flex items-start gap-2 text-sm">
                                <span className="mt-1 h-2 w-2 shrink-0 bg-[#00B7EB]" />
                                <span>{metric}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}

        {!visibleStudies.length ? (
          <div className="p-6 text-sm text-[#555555]">No studies match the current filters.</div>
        ) : null}
      </div>
    </section>
  );
}

export default OpStudyList;