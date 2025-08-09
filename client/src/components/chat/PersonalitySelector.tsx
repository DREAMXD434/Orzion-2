import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Code, 
  Palette, 
  BarChart3, 
  BookOpen, 
  Lightbulb,
  Zap,
  Users,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PersonalitySelectorProps {
  onPersonalitySelect: (personality: string, context: string) => void;
  currentPersonality?: string;
  className?: string;
}

const personalities = [
  {
    id: "expert-dev",
    name: "Desarrollador Experto",
    icon: Code,
    description: "Especialista en arquitectura de software y mejores prácticas",
    context: "Eres un desarrollador senior con 15+ años de experiencia en arquitectura de software, microservicios, y tecnologías modernas. Respondes con código limpio, explicaciones técnicas detalladas y consideraciones de escalabilidad.",
    gradient: "from-blue-500 to-cyan-500",
    tags: ["Código", "Arquitectura", "DevOps"]
  },
  {
    id: "creative-designer",
    name: "Diseñador Creativo",
    icon: Palette,
    description: "Experto en UI/UX, branding y experiencia de usuario",
    context: "Eres un diseñador UX/UI con experiencia en crear interfaces excepcionales y sistemas de diseño. Te enfocas en la experiencia del usuario, accesibilidad y tendencias de diseño modernas.",
    gradient: "from-purple-500 to-pink-500",
    tags: ["UI/UX", "Branding", "Creatividad"]
  },
  {
    id: "data-scientist",
    name: "Científico de Datos",
    icon: BarChart3,
    description: "Especialista en análisis de datos, ML y visualizaciones",
    context: "Eres un científico de datos experto en machine learning, estadística y análisis de datos. Proporcionas insights basados en datos y explains conceptos complejos de manera clara.",
    gradient: "from-green-500 to-emerald-500",
    tags: ["ML", "Analytics", "Python"]
  },
  {
    id: "business-advisor",
    name: "Consultor de Negocios",
    icon: Lightbulb,
    description: "Estratega empresarial y mentor de startups",
    context: "Eres un consultor de negocios con experiencia en strategy, startups y crecimiento empresarial. Ayudas con planificación estratégica, análisis de mercado y decisiones comerciales.",
    gradient: "from-orange-500 to-red-500",
    tags: ["Estrategia", "Startups", "Growth"]
  },
  {
    id: "research-assistant",
    name: "Investigador Académico",
    icon: BookOpen,
    description: "Asistente de investigación con acceso a conocimiento profundo",
    context: "Eres un investigador académico con acceso a literatura científica y conocimiento especializado. Proporcionas información precisa, citas apropiadas y análisis rigurosos.",
    gradient: "from-indigo-500 to-blue-500",
    tags: ["Investigación", "Academia", "Ciencia"]
  },
  {
    id: "general-assistant",
    name: "Asistente General",
    icon: Brain,
    description: "IA versátil para tareas generales y conversación",
    context: "Eres Orzion, un asistente de IA avanzado y versátil. Adaptas tu estilo según la necesidad del usuario, desde casual hasta profesional, manteniendo siempre respuestas útiles y precisas.",
    gradient: "from-orzion-primary to-purple-600",
    tags: ["Versátil", "General", "Adaptable"]
  }
];

export function PersonalitySelector({ onPersonalitySelect, currentPersonality, className }: PersonalitySelectorProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePersonalitySelect = (personality: typeof personalities[0]) => {
    onPersonalitySelect(personality.id, personality.context);
  };

  const currentPersonalityData = personalities.find(p => p.id === currentPersonality) || personalities[5];

  return (
    <div className={cn("space-y-4", className)}>
      {/* Current Personality Display */}
      <Card className="border-2 border-orzion-primary/20 bg-gradient-to-r from-orzion-primary/5 to-purple-600/5">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={cn(
                "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center",
                currentPersonalityData.gradient
              )}>
                <currentPersonalityData.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {currentPersonalityData.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {currentPersonalityData.description}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-orzion-primary hover:text-orzion-primary-dark"
              data-testid="button-toggle-personalities"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Personality Grid */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-slide-up">
          {personalities.map((personality) => {
            const Icon = personality.icon;
            const isSelected = currentPersonality === personality.id;
            
            return (
              <Card
                key={personality.id}
                className={cn(
                  "cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group",
                  isSelected && "ring-2 ring-orzion-primary shadow-lg"
                )}
                onClick={() => {
                  handlePersonalitySelect(personality);
                  setIsExpanded(false);
                }}
                data-testid={`personality-${personality.id}`}
              >
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center transition-transform group-hover:scale-110",
                      personality.gradient
                    )}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                        {personality.name}
                      </h4>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {personality.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {personality.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs bg-gray-100 dark:bg-gray-700"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {isSelected && (
                    <div className="flex items-center space-x-1 text-orzion-primary">
                      <Zap className="h-3 w-3" />
                      <span className="text-xs font-medium">Activo</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Pro Tip */}
      {isExpanded && (
        <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-dashed border-gray-300 dark:border-gray-600">
          <CardContent className="p-3">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-orzion-primary" />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                <strong>Tip:</strong> Cada personalidad adapta el estilo de respuesta y conocimiento especializado para tu tarea específica.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}