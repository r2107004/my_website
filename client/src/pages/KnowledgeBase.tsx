import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Eye, ThumbsUp, BookOpen, ArrowRight } from 'lucide-react';
import { mockKnowledgeArticles } from '@/lib/mockData';

/**
 * Knowledge Base Page - TicketStream
 * Design: Modern SaaS Minimalism with Depth
 * - Grid layout with article cards
 * - Category badges with color coding
 * - View count and helpful rating indicators
 * - Search functionality with icon
 */

const categoryColors: Record<string, string> = {
  'Getting Started': 'bg-blue-100 text-blue-800 border-blue-200',
  'Account': 'bg-purple-100 text-purple-800 border-purple-200',
  'API': 'bg-green-100 text-green-800 border-green-200',
  'Billing': 'bg-orange-100 text-orange-800 border-orange-200',
  'Features': 'bg-pink-100 text-pink-800 border-pink-200',
};

export default function KnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(mockKnowledgeArticles.map(a => a.category)));

  const filteredArticles = mockKnowledgeArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 overflow-auto">
      <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-white p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Knowledge Base</h1>
          <p className="text-muted-foreground">Browse articles and find answers to common questions</p>
        </div>

        {/* Search */}
        <Card className="p-4 mb-8 border-0 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              className="pl-12 h-12 bg-white border-border text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </Card>

        {/* Categories */}
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground mb-3">Filter by Category</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(null)}
              className="rounded-full"
            >
              All Articles
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.length === 0 ? (
            <div className="col-span-full">
              <Card className="p-12 border-0 shadow-sm text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No articles found matching your search.</p>
              </Card>
            </div>
          ) : (
            filteredArticles.map(article => {
              const helpfulPercentage = Math.round((article.helpful / article.views) * 100);
              const categoryColor = categoryColors[article.category] || 'bg-gray-100 text-gray-800 border-gray-200';

              return (
                <Card
                  key={article.id}
                  className="p-6 border-0 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer bg-white group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="outline" className={categoryColor}>
                      {article.category}
                    </Badge>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Eye className="w-4 h-4" />
                      <span>{article.views.toLocaleString()} views</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{helpfulPercentage}% helpful</span>
                    </div>
                  </div>

                  {/* Updated Info */}
                  <p className="text-xs text-muted-foreground mt-4">Updated {article.updatedAt}</p>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
