import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Wand2, 
  Code2, 
  Database, 
  Palette, 
  Brain, 
  FileText, 
  TrendingUp,
  Globe,
  Zap,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartPromptsProps {
  onPromptSelect: (prompt: string) => void;
  className?: string;
}

const smartPrompts = [
  {
    category: "Desarrollo",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
    prompts: [
      {
        title: "Arquitectura Full-Stack",
        prompt: "Diseña una arquitectura completa para una aplicación web moderna con microservicios, considerando escalabilidad, seguridad y mejores prácticas.",
        tags: ["React", "Node.js", "Docker", "AWS"]
      },
      {
        title: "Optimización de Performance",
        prompt: "Analiza y optimiza el rendimiento de mi aplicación web, incluyendo Core Web Vitals, carga de assets y experiencia de usuario.",
        tags: ["Performance", "SEO", "UX"]
      },
      {
        title: "Testing Avanzado",
        prompt: "Crea una estrategia completa de testing que incluya unit tests, integration tests y e2e tests con las mejores herramientas.",
        tags: ["Jest", "Cypress", "Testing"]
      }
    ]
  },
  {
    category: "Datos y IA",
    icon: Database,
    gradient: "from-green-500 to-emerald-500",
    prompts: [
      {
        title: "Machine Learning Pipeline",
        prompt: "Diseña un pipeline completo de machine learning desde la ingesta de datos hasta el deployment del modelo en producción.",
        tags: ["Python", "TensorFlow", "MLOps"]
      },
      {
        title: "Análisis de Big Data",
        prompt: "Crea un sistema de análisis de big data que procese terabytes de información y genere insights automatizados.",
        tags: ["Spark", "Hadoop", "Analytics"]
      },
      {
        title: "Data Visualization",
        prompt: "Desarrolla visualizaciones interactivas y dashboards avanzados que comuniquen insights complejos de manera clara.",
        tags: ["D3.js", "Tableau", "Power BI"]
      }
    ]
  },
  {
    category: "Diseño y UX",
    icon: Palette,
    gradient: "from-purple-500 to-pink-500",
    prompts: [
      {
        title: "Sistema de Diseño",
        prompt: "Crea un sistema de diseño completo con componentes reutilizables, tokens de diseño y documentación detallada.",
        tags: ["Figma", "Design System", "UI Kit"]
      },
      {
        title: "Experiencia Mobile",
        prompt: "Diseña una experiencia mobile-first excepcional con micro-interacciones y animaciones que deleiten al usuario.",
        tags: ["Mobile UX", "Animations", "Gestures"]
      },
      {
        title: "Accesibilidad Avanzada",
        prompt: "Implementa accesibilidad de nivel AAA en mi aplicación, asegurando que sea usable por todos los usuarios.",
        tags: ["A11y", "WCAG", "Inclusive Design"]
      }
    ]
  },
  {
    category: "Negocios",
    icon: TrendingUp,
    gradient: "from-orange-500 to-red-500",
    prompts: [
      {
        title: "Estrategia de Producto",
        prompt: "Desarrolla una estrategia de producto completa con roadmap, KPIs y plan de go-to-market para mi startup tech.",
        tags: ["Product Strategy", "KPIs", "GTM"]
      },
      {
        title: "Growth Hacking",
        prompt: "Crea un plan de growth hacking con experimentos específicos para aumentar la adquisición y retención de usuarios.",
        tags: ["Growth", "Analytics", "Conversion"]
      },
      {
        title: "Monetización SaaS",
        prompt: "Diseña una estrategia de monetización para mi SaaS con pricing tiers, freemium model y optimización de revenue.",
        tags: ["SaaS", "Pricing", "Revenue"]
      }
    ]
  }
];

export function SmartPrompts({ onPromptSelect, className }: SmartPromptsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(smartPrompts[0].category);
  const [hoveredPrompt, setHoveredPrompt] = useState<string | null>(null);

  const currentCategory = smartPrompts.find(cat => cat.category === selectedCategory)!;

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <Wand2 className="h-6 w-6 text-orzion-primary" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Prompts Inteligentes
          </h3>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Plantillas profesionales para tareas complejas
        </p>
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap justify-center gap-3">
        {smartPrompts.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.category;
          
          return (
            <Button
              key={category.category}
              variant={isSelected ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.category)}
              className={cn(
                "flex items-center space-x-2 transition-all duration-200",
                isSelected && `bg-gradient-to-r ${category.gradient} text-white hover:shadow-lg`
              )}
              data-testid={`category-${category.category.toLowerCase()}`}
            >
              <Icon className="h-4 w-4" />
              <span>{category.category}</span>
            </Button>
          );
        })}
      </div>

      {/* Prompts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentCategory.prompts.map((prompt, index) => (
          <Card
            key={index}
            className={cn(
              "cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group",
              hoveredPrompt === `${selectedCategory}-${index}` && "shadow-xl -translate-y-1"
            )}
            onMouseEnter={() => setHoveredPrompt(`${selectedCategory}-${index}`)}
            onMouseLeave={() => setHoveredPrompt(null)}
            onClick={() => onPromptSelect(prompt.prompt)}
            data-testid={`prompt-${selectedCategory.toLowerCase()}-${index}`}
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <h4 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-orzion-primary transition-colors">
                  {prompt.title}
                </h4>
                <div className={cn(
                  "w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center transition-transform group-hover:scale-110",
                  currentCategory.gradient
                )}>
                  <Star className="h-4 w-4 text-white" />
                </div>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {prompt.prompt.length > 100 
                  ? `${prompt.prompt.substring(0, 100)}...` 
                  : prompt.prompt
                }
              </p>
              
              <div className="flex flex-wrap gap-2">
                {prompt.tags.map((tag, tagIndex) => (
                  <Badge
                    key={tagIndex}
                    variant="secondary"
                    className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "w-full bg-gradient-to-r text-white transition-all duration-200 group-hover:shadow-lg",
                  currentCategory.gradient
                )}
              >
                <Zap className="h-4 w-4 mr-2" />
                Usar Prompt
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pro Tip */}
      <Card className="bg-gradient-to-r from-orzion-primary/10 to-purple-600/10 border-orzion-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orzion-primary to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                💡 Tip Profesional
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Personaliza estos prompts con tu contexto específico para obtener mejores resultados
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}