import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";
import { insertPreferenceSchema, type User, type Preference } from "@shared/schema";
import { z } from "zod";

const preferenceFormSchema = insertPreferenceSchema.extend({
  categories: z.array(z.string()).min(1, "Выберите хотя бы одну категорию"),
  topics: z.array(z.string()).min(1, "Выберите хотя бы одну тему"),
});

type PreferenceFormData = z.infer<typeof preferenceFormSchema>;

const CATEGORIES = [
  "Технологии",
  "Бизнес",
  "Финансы",
  "Здравоохранение",
  "Образование",
  "Маркетинг",
  "Дизайн",
  "Инженерия",
];

const TOPICS = [
  "ИИ и машинное обучение",
  "Облачные вычисления",
  "Кибербезопасность",
  "Аналитика данных",
  "Управление продуктом",
  "Лидерство",
  "Инновации",
  "Устойчивое развитие",
];

export default function Preferences() {
  const { toast } = useToast();

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: preferences, isLoading: prefsLoading } = useQuery<Preference>({
    queryKey: ["/api/preferences"],
  });

  const form = useForm<PreferenceFormData>({
    resolver: zodResolver(preferenceFormSchema),
    values: {
      userId: user?.id || "",
      categories: preferences?.categories || [],
      topics: preferences?.topics || [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: PreferenceFormData) => {
      return await apiRequest("POST", "/api/preferences", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/preferences"] });
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      toast({
        title: "Настройки сохранены",
        description: "Ваши рекомендации будут обновлены на основе новых предпочтений.",
      });
    },
  });

  const onSubmit = (data: PreferenceFormData) => {
    mutation.mutate({ ...data, userId: user?.id || "" });
  };

  const isLoading = userLoading || prefsLoading;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-12 w-64" />
        <Card className="p-6">
          <Skeleton className="h-24 w-full" />
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Настройки</h1>
        <p className="text-muted-foreground">
          Настройте параметры рекомендаций
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Профиль</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="text-2xl">
                {user?.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <p className="font-semibold text-lg" data-testid="text-username">{user?.username}</p>
              <p className="text-sm text-muted-foreground" data-testid="text-email">{user?.email}</p>
              <p className="text-sm text-muted-foreground mt-1" data-testid="text-industry">
                {user?.industry}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Предпочтения рекомендаций</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <Label className="text-base font-semibold mb-4 block">
                  Интересующие категории
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  {CATEGORIES.map((category) => (
                    <div key={category} className="flex items-center gap-2">
                      <Checkbox
                        id={`cat-${category}`}
                        checked={form.watch("categories")?.includes(category)}
                        onCheckedChange={(checked) => {
                          const current = form.getValues("categories") || [];
                          if (checked) {
                            form.setValue("categories", [...current, category]);
                          } else {
                            form.setValue(
                              "categories",
                              current.filter((c) => c !== category)
                            );
                          }
                        }}
                        data-testid={`checkbox-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <Label
                        htmlFor={`cat-${category}`}
                        className="text-sm cursor-pointer"
                      >
                        {category}
                      </Label>
                    </div>
                  ))}
                </div>
                {form.formState.errors.categories && (
                  <p className="text-sm text-destructive mt-2">
                    {form.formState.errors.categories.message}
                  </p>
                )}
              </div>

              <div>
                <Label className="text-base font-semibold mb-4 block">
                  Интересующие темы
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  {TOPICS.map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <Checkbox
                        id={`topic-${topic}`}
                        checked={form.watch("topics")?.includes(topic)}
                        onCheckedChange={(checked) => {
                          const current = form.getValues("topics") || [];
                          if (checked) {
                            form.setValue("topics", [...current, topic]);
                          } else {
                            form.setValue(
                              "topics",
                              current.filter((t) => t !== topic)
                            );
                          }
                        }}
                        data-testid={`checkbox-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <Label
                        htmlFor={`topic-${topic}`}
                        className="text-sm cursor-pointer"
                      >
                        {topic}
                      </Label>
                    </div>
                  ))}
                </div>
                {form.formState.errors.topics && (
                  <p className="text-sm text-destructive mt-2">
                    {form.formState.errors.topics.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  data-testid="button-save-preferences"
                >
                  {mutation.isPending ? "Сохранение..." : "Сохранить настройки"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
