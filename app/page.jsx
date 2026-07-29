'use client';

import { MovieProvider } from '@/contexts/MovieContext';
import { SearchBar } from '@/components/SearchBar';
import { FilterPanel } from '@/components/FilterPanel';
import { MovieGrid } from '@/components/MovieGrid';
import { Clapperboard } from 'lucide-react';

function PageContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-secondary bg-background/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent rounded-lg">
              <Clapperboard className="h-6 w-6 text-background" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">CineScope</h1>
              <p className="text-sm text-foreground/60">Discover movies. Like. Watch later.</p>
            </div>
          </div>
          <SearchBar />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-lg font-bold text-foreground mb-4">Filters</h2>
              <FilterPanel />
            </div>
          </aside>

          {/* Main - Movie Grid */}
          <section className="lg:col-span-3">
            <MovieGrid />
          </section>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <MovieProvider>
      <PageContent />
    </MovieProvider>
  );
}
