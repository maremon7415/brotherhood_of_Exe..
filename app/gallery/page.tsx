'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Video, ImageIcon } from 'lucide-react';

interface GalleryItem {
  _id: string;
  title: string;
  type: 'image' | 'video';
  event?: string;
  uploadedAt: Date;
  thumbnail: string;
}

const mockGalleryItems: GalleryItem[] = [
  {
    _id: '1',
    title: 'Championship Finals Highlights',
    type: 'video',
    event: 'Championship Finals',
    uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    thumbnail: '/championship-highlights-video.jpg',
  },
  {
    _id: '2',
    title: 'Team Training Session',
    type: 'image',
    event: 'Training',
    uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    thumbnail: '/team-training-esports.jpg',
  },
  {
    _id: '3',
    title: 'Victory Celebration',
    type: 'image',
    event: 'Championship Finals',
    uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    thumbnail: '/victory-celebration-esports-team.jpg',
  },
  {
    _id: '4',
    title: 'Match Day Coverage',
    type: 'video',
    event: 'Regional Qualifiers',
    uploadedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    thumbnail: '/esports-match-coverage.jpg',
  },
  {
    _id: '5',
    title: 'Behind the Scenes',
    type: 'image',
    event: 'Team Event',
    uploadedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    thumbnail: '/behind-scenes-gaming-team.jpg',
  },
  {
    _id: '6',
    title: 'Tournament Bracket Reveal',
    type: 'video',
    event: 'Tournament',
    uploadedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    thumbnail: '/tournament-esports-bracket.jpg',
  },
];

export default function GalleryPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'image' | 'video'>('all');

  const filteredItems = mockGalleryItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.event?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-4">Gallery</h1>
          <p className="text-primary-foreground/80 text-lg">Photos and videos from matches and events</p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search gallery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {['all', 'image', 'video'].map((type) => (
              <Button
                key={type}
                variant={typeFilter === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTypeFilter(type as any)}
                className="gap-2 capitalize"
              >
                {type === 'image' && <ImageIcon className="w-4 h-4" />}
                {type === 'video' && <Video className="w-4 h-4" />}
                {type === 'all' ? 'All' : type}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No gallery items found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item._id}
                className="group relative bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative h-64 bg-muted overflow-hidden">
                  <img
                    src={item.thumbnail || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-primary text-primary-foreground rounded-full p-4">
                      {item.type === 'video' ? (
                        <Video className="w-8 h-8" />
                      ) : (
                        <ImageIcon className="w-8 h-8" />
                      )}
                    </div>
                  </div>

                  {/* Type Badge */}
                  <Badge
                    variant="secondary"
                    className="absolute top-3 right-3 gap-1 capitalize"
                  >
                    {item.type === 'video' && <Video className="w-3 h-3" />}
                    {item.type === 'image' && <ImageIcon className="w-3 h-3" />}
                    {item.type}
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    {item.event && (
                      <Badge variant="outline" className="text-xs">
                        {item.event}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {item.uploadedAt.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
