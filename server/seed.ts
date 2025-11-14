import { db } from "./db";
import { recommendations } from "@shared/schema";

const sampleRecommendations = [
  {
    title: "Платформа аналитики на ИИ",
    description: "Превратите бизнес-данные в практические выводы с помощью передовых технологий ИИ",
    category: "Технологии",
    industry: "Технологии",
    url: "https://example.com/ai-analytics",
    tags: ["ИИ", "Аналитика", "Наука о данных"],
  },
  {
    title: "Лучшие практики миграции в облако",
    description: "Полное руководство по успешной миграции инфраструктуры в облако",
    category: "Технологии",
    industry: "Технологии",
    url: "https://example.com/cloud-migration",
    tags: ["Облачные вычисления", "Инфраструктура", "DevOps"],
  },
  {
    title: "Фреймворк кибербезопасности 2024",
    description: "Основные практики безопасности для защиты организации от современных угроз",
    category: "Технологии",
    industry: "Технологии",
    url: "https://example.com/cybersecurity",
    tags: ["Кибербезопасность", "Безопасность", "Лучшие практики"],
  },
  {
    title: "Стратегии финансового планирования",
    description: "Экспертные стратегии для оптимизации финансового здоровья вашей организации",
    category: "Финансы",
    industry: "Финансы",
    url: "https://example.com/finance",
    tags: ["Финансы", "Планирование", "Стратегия"],
  },
  {
    title: "Саммит инноваций в здравоохранении",
    description: "Откройте для себя последние инновации, трансформирующие медицинское обслуживание",
    category: "Здравоохранение",
    industry: "Здравоохранение",
    url: "https://example.com/healthcare",
    tags: ["Здравоохранение", "Инновации", "Технологии"],
  },
  {
    title: "Инструменты продуктивности удалённой работы",
    description: "Лучшие инструменты и методы для максимизации продуктивности удалённых команд",
    category: "Бизнес",
    industry: "Бизнес",
    url: "https://example.com/remote-work",
    tags: ["Удалённая работа", "Продуктивность", "Сотрудничество"],
  },
  {
    title: "Тренды цифрового маркетинга 2024",
    description: "Будьте впереди с новейшими стратегиями и трендами цифрового маркетинга",
    category: "Маркетинг",
    industry: "Маркетинг",
    url: "https://example.com/marketing",
    tags: ["Маркетинг", "Цифровой", "Тренды"],
  },
  {
    title: "Принципы UI/UX дизайна",
    description: "Освойте основы создания исключительного пользовательского опыта",
    category: "Дизайн",
    industry: "Дизайн",
    url: "https://example.com/design",
    tags: ["Дизайн", "UX", "UI"],
  },
  {
    title: "Программа развития лидерства",
    description: "Повысьте свои лидерские навыки с помощью проверенных фреймворков и практик",
    category: "Бизнес",
    industry: "Бизнес",
    url: "https://example.com/leadership",
    tags: ["Лидерство", "Управление", "Развитие"],
  },
];

async function seed() {
  try {
    console.log("Seeding recommendations...");

    for (const rec of sampleRecommendations) {
      await db.insert(recommendations).values(rec);
    }

    console.log("✅ Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding:", error);
    process.exit(1);
  }
}

seed();
