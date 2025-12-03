import React from 'react';
import { ChevronRight } from 'lucide-react';
import TVShowCard from './TVShowCard';
import { ScrollArea, ScrollBar } from './ui/scroll-area';
import { Skeleton } from './ui/skeleton';

const TVShowSection = ({ title, shows, loading, onSeeAll }) => {
  if (loading) {
    return (
      <div className="mb-8">
        <Skeleton className="w-48 h-8 bg-white/5 mb-4" />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3] bg-white/5 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!shows || shows.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 
          className="text-xl font-bold"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          {title}
        </h2>
        {onSeeAll && (
          <button
            onClick={onSeeAll}
            className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
          >
            See All
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4">
          {shows.map((show) => (
            <div key={show.id} className="w-[150px] flex-shrink-0">
              <TVShowCard show={show} />
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default TVShowSection;
