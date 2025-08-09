import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Crown, 
  Zap, 
  Brain, 
  FileText, 
  Code, 
  BarChart3, 
  Palette, 
  Globe, 
  Languages,
  Shield,
  Clock,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PremiumFeaturesProps {
  onFeatureSelect?: (feature: string) => void;
  className?: string;
}

const premiumFeatures = [
  {
    id: "advanced-coding",
    icon: Code,
    title: "Código Avanzado",
    description: "Generación de código complejo, refactoring y debugging",
    examples: ["Arquitecturas completas", "Optimización de rendimiento", "Debugging avanzado"],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: "data-analysis",
    icon: BarChart3,
    title: "Análisis de Datos",
    description: "Análisis profundo de datos y visualizaciones",
    examples: ["Análisis estadístico", "Machine Learning", "Reportes automáticos"],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    id: "creative-design",
    icon: Palette,
    title: "Diseño Creativo",
    description: "Ayuda con UI/UX, branding y contenido visual",
    examples: ["Prototipos de UI", "Sistemas de diseño", "Branding completo"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: "multilingual",
    icon: Languages,
    title: "Multiidioma",
    description: "Comunicación fluida en múltiples idiomas",
    examples: ["Traducción precisa", "Localización", "Contexto cultural"],
    gradient: "from-orange-500 to-red-500"
  },
  {
    id: "document-processing",
    icon: FileText,
    title: "Procesamiento de Documentos",
    description: "Análisis y generación de documentos complejos",
    examples: ["PDFs extensos", "Contratos legales", "Reportes técnicos"],
    gradient: "from-indigo-500 to-blue-500"
  },
  {
    id: "real-time-web",
    icon: Globe,
    title: "Web en Tiempo Real",
    description: "Búsqueda y análisis de información actual",
    examples: ["Noticias actuales", "Datos de mercado", "Investigación web"],
    gradient: "from-teal-500 to-green-500"
  }
];

export function PremiumFeatures({ onFeatureSelect, className }: PremiumFeaturesProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const handleFeatureClick = (featureId: string) => {
    setSelectedFeature(featureId);
    onFeatureSelect?.(featureId);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Premium Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Crown className="h-8 w-8 text-yellow-500" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-orzion-primary to-purple-600 bg-clip-text text-transparent">
            Orzion Premium
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Funcionalidades avanzadas de IA para profesionales y equipos. 
          Experimenta todo el poder de Orzion-2 sin limitaciones.
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Badge variant="secondary" className="bg-gradient-to-r from-orzion-primary to-purple-600 text-white">
            <Zap className="h-3 w-3 mr-1" />
            Respuestas Ultra Rápidas
          </Badge>
          <Badge variant="secondary" className="bg-gradient-to-r from-orzion-secondary to-emerald-600 text-white">
            <Shield className="h-3 w-3 mr-1" />
            Datos Seguros
          </Badge>
          <Badge variant="secondary" className="bg-gradient-to-r from-orzion-accent to-yellow-600 text-white">
            <Clock className="h-3 w-3 mr-1" />
            24/7 Disponible
          </Badge>
        </div>
      </div>

      <Separator />

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {premiumFeatures.map((feature) => {
          const Icon = feature.icon;
          const isSelected = selectedFeature === feature.id;
          
          return (
            <Card 
              key={feature.id}
              className={cn(
                "cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group",
                isSelected && "ring-2 ring-orzion-primary shadow-2xl -translate-y-2"
              )}
              onClick={() => handleFeatureClick(feature.id)}
              data-testid={`premium-feature-${feature.id}`}
            >
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center transition-transform group-hover:scale-110",
                    feature.gradient
                  )}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                      {feature.title}
                    </CardTitle>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Capacidades incluidas:
                  </h4>
                  <ul className="space-y-2">
                    {feature.examples.map((example, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "w-full mt-4 bg-gradient-to-r text-white hover:shadow-lg transition-all duration-200",
                      feature.gradient,
                      isSelected && "opacity-75"
                    )}
                    data-testid={`button-use-${feature.id}`}
                  >
                    {isSelected ? "Activado" : "Usar Esta Función"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Usage Stats */}
      <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-dashed border-gray-300 dark:border-gray-600">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Brain className="h-6 w-6 text-orzion-primary" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Estado del Sistema Orzion-2
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-orzion-primary">99.9%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tiempo Activo</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-orzion-secondary">&lt; 500ms</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Tiempo de Respuesta</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-orzion-accent">Ilimitado</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Uso Premium</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}