import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { fetchOpStudies } from '@/lib/api';
import type { ArchiveQuery, ChannelName, FilterState, OpStudy, StudyCategory } from '@/types';
import OpStudyList from '@/components/OpStudyList';

export interface ArchiveSectionProps {
  className?: string;
}

const defaultFilters: FilterState = { category: 'All', query: '', channel: 'All' };

const channelOptions: Array<ChannelName | 'All'> = ['All', 'Cyan', 'Magenta', 'Yellow', 'Key'];
const yearOptions = [2024, 2023, 2022, 2021, 2020, 2019];

export function ArchiveSection({ className = '' }: ArchiveSectionProps) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [studies, setStudies] = useState<OpStudy[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const query = useMemo<ArchiveQuery>(() => {
    const next: ArchiveQuery = {};
    if (filters.category !== 'All') next.category = filters.category as Exclude<StudyCategory, 'All'>;
    if (filters.channel !== 'All') next.channel = filters.channel;
    if (filters.query.trim()) next.query = filters.query.trim();
    return next;
  }, [filters]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    fetchOpStudies(query)
      .then((response) => {
        if (!alive) return;
        if (response?.ok) {
          setStudies(response?.data ?? []);
          setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          return;
        }
        setStudies([]);
        setError(response?.error ?? 'Unable to load archive records.');
      })
      .catch(() => {
        if (!alive) return;
        setStudies([]);
        setError('Unable to load archive records.');
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [query]);

  const handleCategory = (category: StudyCategory) => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleChannel = (channel: ChannelName | 'All') => {
    setFilters((prev) => ({ ...prev, channel }));
  };

  const handleYear = (year: number | 'All') => {
    setFilters((prev) => ({ ...prev, query: year === 'All' ? prev.query : String(year) }));
  };

  const handleReset = () => {
    setFilters(defaultFilters);
  };

  return (
    <section className={`border-t border-black bg-[#F9F9F9] ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 border-b border-black pb-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#555555]">Live archive / sqlite</p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-3xl uppercase tracking-[-0.04em] text-black sm:text-4xl">
              Studies indexed by channel, year, and medium
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#555555]">
              Validated filters query the live archive. Expand any record for the full study, metrics, and channel notes.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 lg:items-end">
            <div className="flex flex-wrap gap-2">
              {channelOptions.map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => handleChannel(channel)}
                  className={`border border-black px-3 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                    filters.channel === channel ? 'bg-[#00B7EB] text-black' : 'bg-[#F9F9F9] text-black hover:bg-black hover:text-[#F9F9F9]'
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {yearOptions.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => handleYear(year)}
                  className="border border-black px-3 py-2 text-xs uppercase tracking-[0.2em] text-black transition-colors hover:bg-black hover:text-[#F9F9F9]"
                >
                  {year}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleYear('All')}
                className="border border-black px-3 py-2 text-xs uppercase tracking-[0.2em] text-black transition-colors hover:bg-black hover:text-[#F9F9F9]"
              >
                All years
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-b border-black pb-6">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Branding', 'UI/UX', 'Development', 'Motion', 'Print'] as StudyCategory[]).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategory(category)}
                className={`border border-black px-3 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                  filters.category === category ? 'bg-black text-[#F9F9F9]' : 'bg-[#F9F9F9] text-black hover:bg-[#00B7EB]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-[#555555]">
            <span className="min-w-0 truncate">Query: {filters.query?.trim() ? filters.query : 'none'}</span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 border border-black px-3 py-2 text-black transition-colors hover:bg-black hover:text-[#F9F9F9]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 border border-black bg-white px-4 py-5">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <p className="text-sm text-[#555555]">Loading archive records…</p>
            </motion.div>
          ) : error ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3 border border-black bg-white px-4 py-5">
              <AlertCircle className="mt-0.5 h-4 w-4" />
              <div className="min-w-0">
                <p className="text-sm uppercase tracking-[0.2em] text-black">Archive unavailable</p>
                <p className="mt-1 text-sm text-[#555555]">{error}</p>
              </div>
            </motion.div>
          ) : studies.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border border-black bg-white px-4 py-5">
              <p className="text-sm uppercase tracking-[0.2em] text-black">No studies matched</p>
              <p className="mt-1 text-sm text-[#555555]">Adjust the channel, year, or category filters and try again.</p>
            </motion.div>
          ) : (
            <OpStudyList
              studies={studies}
              filters={filters}
              onFiltersChange={setFilters}
              className="mt-0"
            />
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-black pt-4 text-xs uppercase tracking-[0.2em] text-[#555555]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {studies.length} records
          </span>
          <span>Updated {lastUpdated || 'just now'}</span>
        </div>
      </div>
    </section>
  );
}

export default ArchiveSection;