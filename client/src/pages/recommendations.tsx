import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star, ExternalLink, Search } from "lucide-react";
import type { Recommendation } from "@shared/schema";

export default function Recommendations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [industryFilter, setIndustryFilter] = useState<string>("all");

  const { data: recommendations, isLoading } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations"],
  });

  const filteredRecommendations = recommendations?.filter((rec) => {
    const matchesSearch =
      rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || rec.category === categoryFilter;
    const matchesIndustry =
      industryFilter === "all" || rec.industry === industryFilter;

    return matchesSearch && matchesCategory && matchesIndustry;
  });

  const categories = recommendations
    ? Array.from(new Set(recommendations.map((r) => r.category)))
    : [];
  const industries = recommendations
    ? Array.from(new Set(recommendations.map((r) => r.industry)))
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Рекомендации</h1>
        <p className="text-muted-foreground">
          Откройте для себя персонализированный контент на основе ваших предпочтений
        </p>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск рекомендаций..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-recommendations"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger data-testid="select-category-filter">
              <SelectValue placeholder="Все категории" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все категории</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={industryFilter} onValueChange={setIndustryFilter}>
            <SelectTrigger data-testid="select-industry-filter">
              <SelectValue placeholder="Все отрасли" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все отрасли</SelectItem>
              {industries.map((ind) => (
                <SelectItem key={ind} value={ind}>
                  {ind}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="w-16 h-16 rounded-md mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-full mb-4" />
              <Skeleton className="h-8 w-24" />
            </Card>
          ))}
        </div>
      ) : filteredRecommendations && filteredRecommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecommendations.map((rec) => (
            <Card key={rec.id} className="p-6 flex flex-col hover-elevate" data-testid={`card-recommendation-${rec.id}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                    {rec.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {rec.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">{rec.category}</Badge>
                <Badge variant="outline">{rec.industry}</Badge>
                {rec.tags.slice(0, 1).map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Button variant="outline" className="mt-auto" asChild>
                <a href={rec.url || "#"} target="_blank" rel="noopener noreferrer">
                  Подробнее
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Рекомендации не найдены</h3>
          <p className="text-muted-foreground">
            Попробуйте изменить фильтры или обновить свои предпочтения
          </p>
        </Card>
      )}
    </div>
  );
}
