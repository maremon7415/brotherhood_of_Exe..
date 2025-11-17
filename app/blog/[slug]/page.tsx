'use client';

import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Eye, Share2 } from 'lucide-react';

interface BlogPostDetail {
  title: string;
  author: string;
  category: string;
  tags: string[];
  content: string;
  publishedAt: Date;
  viewCount: number;
}

const mockBlogPosts: Record<string, BlogPostDetail> = {
  'championship-victory': {
    title: 'Championship Victory: How Brotherhood Dominated the Finals',
    author: 'Admin',
    category: 'Tournaments',
    tags: ['championship', 'victory', 'strategy'],
    content: `Our journey to the championship title was nothing short of extraordinary. After weeks of intensive training and strategic planning, the Brotherhood team stepped onto the virtual pitch with one goal: to win it all.

## The Build-Up

The path to the finals was challenging. We faced fierce competition from elite teams across Europe and beyond. But with exceptional performances from our players and a cohesive team strategy, we secured our spot in the championship finals.

## The Finals Match

The championship match was intense from the first whistle. Both teams played at the highest level, but our preparation and adaptability made the difference. ShadowStrike's clinical finishing combined with MidKing's creative play in midfield proved decisive.

## Key Moments

- 15th minute: Opening goal by ShadowStrike showcased our attacking prowess
- 32nd minute: Crucial defensive save by DefenseWall prevented the equalizer
- 67th minute: MidKing's beautiful assist setup the insurance goal
- Final whistle: Victory secured with a final score of 3-1

## What's Next

This championship victory is just the beginning. We're setting our sights on international tournaments and continuing to raise the standard of competitive eFootball.

Thank you to our fans for the incredible support throughout this journey!`,
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    viewCount: 2340,
  },
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = mockBlogPosts[slug] || mockBlogPosts['championship-victory'];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/blog">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </Button>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 pb-20">
        {/* Hero Image */}
        <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-8 flex items-center justify-center">
          <div className="text-8xl font-bold text-primary/20">
            {post.title.charAt(0)}
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold mb-6">{post.title}</h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8 pb-8 border-b border-border">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {post.publishedAt.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            {post.author}
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            {post.viewCount.toLocaleString()} views
          </div>
          <Badge variant="outline">{post.category}</Badge>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none mb-8">
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('##')) {
              return (
                <h2 key={idx} className="text-2xl font-bold mt-8 mb-4">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('-')) {
              return (
                <ul key={idx} className="list-disc list-inside space-y-2 mb-4">
                  {paragraph
                    .split('\n')
                    .filter((line) => line.startsWith('-'))
                    .map((line, i) => (
                      <li key={i} className="text-muted-foreground">
                        {line.replace('- ', '')}
                      </li>
                    ))}
                </ul>
              );
            }
            return (
              <p key={idx} className="text-muted-foreground leading-relaxed mb-4">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        <div className="mb-8 pb-8 border-b border-border">
          <h3 className="font-semibold mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="capitalize">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Share */}
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Share2 className="w-4 h-4" />
            Share Article
          </Button>
        </div>
      </article>
    </div>
  );
}
