import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, TrendingUp, Users, BookOpen, ExternalLink } from "lucide-react";
import type { Recommendation } from "@shared/schema";

export default function Dashboard() {
  const { data: recommendations, isLoading } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations/recent"],
  });

  const stats = [
    {
      title: "Всего рекомендаций",
      value: recommendations?.length || 0,
      icon: Star,
    },
    {
      title: "Категории",
      value: recommendations ? new Set(recommendations.map((r) => r.category)).size : 0,
      icon: BookOpen,
    },
    {
      title: "За неделю",
      value: recommendations?.filter((r) => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return new Date(r.createdAt) > weekAgo;
      }).length || 0,
      icon: TrendingUp,
    },
    {
      title: "Отрасли",
      value: recommendations ? new Set(recommendations.map((r) => r.industry)).size : 0,
      icon: Users,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Главная</h1>
        <p className="text-muted-foreground">
          Обзор ваших персонализированных рекомендаций
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Последние рекомендации</h2>
          <Button variant="outline" asChild data-testid="button-view-all">
            <a href="/recommendations">Смотреть все</a>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="p-6">
                <Skeleton className="w-16 h-16 rounded-md mb-4" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <Skeleton className="h-8 w-24" />
              </Card>
            ))}
          </div>
        ) : recommendations && recommendations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.slice(0, 6).map((rec) => (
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
                  {rec.tags.slice(0, 2).map((tag) => (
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
            <h3 className="text-lg font-semibold mb-2">Пока нет рекомендаций</h3>
            <p className="text-muted-foreground mb-6">
              Настройте свои предпочтения для получения персонализированных рекомендаций
            </p>
            <Button asChild>
              <a href="/preferences">Настроить предпочтения</a>
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
