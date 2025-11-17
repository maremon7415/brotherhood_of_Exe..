'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Search, Calendar, User } from 'lucide-react';

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt: Date;
  viewCount: number;
}

const mockBlogPosts: BlogPost[] = [
  {
    _id: '1',
    title: 'Championship Victory: How Brotherhood Dominated the Finals',
    slug: 'championship-victory',
    excerpt: 'A deep dive into our winning strategy and key moments from the championship finals.',
    author: 'Admin',
    category: 'Tournaments',
    tags: ['championship', 'victory', 'strategy'],
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    viewCount: 2340,
  },
  {
    _id: '2',
    title: 'Meet the New Players: Introducing Our Latest Signings',
    slug: 'meet-new-players',
    excerpt: 'Learn about our exciting new roster additions and their backgrounds.',
    author: 'Admin',
    category: 'Team',
    tags: ['new-players', 'roster', 'announcement'],
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    viewCount: 1890,
  },
  {
    _id: '3',
    title: 'eFootball Tips: Mastering the Midfield',
    slug: 'mastering-midfield',
    excerpt: 'Expert tips for improving your midfield play and ball control techniques.',
    author: 'ShadowStrike',
    category: 'Tips & Guides',
    tags: ['gameplay', 'tips', 'midfield'],
    publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    viewCount: 3240,
  },
  {
    _id: '4',
    title: 'Tournament Recap: Regional Qualifiers Results',
    slug: 'tournament-recap',
    excerpt: 'Summary of results and standout performances from the regional qualifying rounds.',
    author: 'Moderator',
    category: 'Tournaments',
    tags: ['tournament', 'results', 'qualifiers'],
    publishedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    viewCount: 1540,
  },
  {
    _id: '5',
    title: 'Behind the Scenes: A Day in the Life of a Professional Player',
    slug: 'behind-scenes',
    excerpt: 'Follow our players through their daily training routines and preparation methods.',
    author: 'Admin',
    category: 'Team',
    tags: ['behind-scenes', 'training', 'lifestyle'],
    publishedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    viewCount: 2100,
  },
];

const categories = ['All', 'Tournaments', 'Team', 'Tips & Guides', 'Community'];

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    return mockBlogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || post.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-4">Brotherhood Blog</h1>
          <p className="text-primary-foreground/80 text-lg">News, stories, and insights from the team</p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={category === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No posts found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPosts.map((post, idx) => (
              <Link key={post._id} href={`/blog/${post.slug}`}>
                <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    {/* Featured Image Placeholder */}
                    <div className="w-full md:w-64 h-48 md:h-auto bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <div className="text-6xl font-bold text-primary/20">
                        {post.title.charAt(0)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline">{post.category}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {post.viewCount.toLocaleString()} views
                        </span>
                      </div>

                      <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.publishedAt.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {post.author}
                          </div>
                        </div>
                        <span className="text-primary font-medium hover:underline">
                          Read More →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
