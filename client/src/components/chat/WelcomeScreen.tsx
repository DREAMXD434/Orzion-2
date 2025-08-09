import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PremiumFeatures } from "@/components/premium/PremiumFeatures";
import { SmartPrompts } from "@/components/chat/SmartPrompts";
import { 
  Bot, 
  Sparkles, 
  Code, 
  BarChart3, 
  FileText, 
  Palette,
  Zap,
  Brain,
  ArrowRight,
  Clock,
  Globe,
  Wand2,
  Crown
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WelcomeScreenProps {
  onStartChat: () => void;
  onQuickStart: (prompt: string) => void;
  className?: string;
}

const quickStartPrompts = [
  {
    icon: Code,
    title: "Código Inteligente",
    prompt: "Ayúdame a crear una aplicación web moderna con las mejores prácticas",
    description: "Arquitectura, desarrollo y optimización",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: BarChart3,
    title: "Análisis de Datos",
    prompt: "Necesito analizar datos complejos y crear visualizaciones claras",
    description: "Insights y reportes automatizados",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: FileText,
    title: "Documentación Pro",
    prompt: "Crear documentación técnica profesional y guías completas",
    description: "Manuales y especificaciones técnicas",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Palette,
    title: "Diseño Creativo",
    prompt: "Diseñar una interfaz moderna y atractiva para mi proyecto",
    description: "UI/UX y sistemas de diseño",
    gradient: "from-orange-500 to-red-500"
  }
];

const features = [
  { icon: Zap, text: "Respuestas instantáneas" },
  { icon: Brain, text: "IA avanzada multimodal" },
  { icon: Globe, text: "Conocimiento actualizado" },
  { icon: Clock, text: "Disponible 24/7" }
];

export function WelcomeScreen({ onStartChat, onQuickStart, className }: WelcomeScreenProps) {
  return (
    <div className={cn("flex-1 overflow-auto", className)}>
      <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8 md:space-y-12">
        {/* Hero Section - Mobile Optimized */}
        <div className="text-center space-y-6 md:space-y-8">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-orzion-primary to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Bot className="h-8 w-8 md:h-10 md:w-10 text-white" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-orzion-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Orzion
                </h1>
                <p className="text-lg md:text-xl font-medium text-muted-foreground">
                  Asistente de IA más avanzado del mundo
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <Badge className="bg-gradient-to-r from-orzion-primary to-purple-600 text-white px-3 md:px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                Modelo Orzion-2
              </Badge>
              <Badge variant="outline" className="border-orzion-secondary text-orzion-secondary">
                By OrzattyStudios
              </Badge>
            </div>

            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
              Experimenta la próxima generación de inteligencia artificial. Orzion-2 combina 
              razonamiento avanzado, creatividad ilimitada y conocimiento profundo para ayudarte 
              con cualquier tarea profesional o personal.
            </p>
          </div>

          {/* Features Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center space-x-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-lg border border-gray-200 dark:border-gray-700"
                >
                  <Icon className="h-4 w-4 text-orzion-primary" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {feature.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Main CTA */}
          <div className="space-y-4">
            <Button
              onClick={onStartChat}
              size="lg"
              className="bg-gradient-to-r from-orzion-primary to-purple-600 hover:from-orzion-primary-dark hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
              data-testid="button-start-new-chat"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Comenzar Nueva Conversación
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              O prueba una de nuestras funciones especializadas abajo
            </p>
          </div>
        </div>

        {/* Quick Start Actions */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Comienza Rápidamente
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Selecciona una especialidad y comienza inmediatamente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStartPrompts.map((prompt, index) => {
              const Icon = prompt.icon;
              return (
                <Card 
                  key={index}
                  className="cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group"
                  onClick={() => onQuickStart(prompt.prompt)}
                  data-testid={`quick-start-${index}`}
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={cn(
                      "w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br flex items-center justify-center transition-transform group-hover:scale-110",
                      prompt.gradient
                    )}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {prompt.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {prompt.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "w-full bg-gradient-to-r text-white transition-all duration-200 group-hover:shadow-lg",
                        prompt.gradient
                      )}
                    >
                      Comenzar
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Advanced Features Tabs */}
        <div className="space-y-6">
          <Tabs defaultValue="prompts" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
              <TabsTrigger value="prompts" className="flex items-center space-x-2">
                <Wand2 className="h-4 w-4" />
                <span>Prompts Pro</span>
              </TabsTrigger>
              <TabsTrigger value="premium" className="flex items-center space-x-2">
                <Crown className="h-4 w-4" />
                <span>Premium</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="prompts" className="mt-8">
              <SmartPrompts onPromptSelect={onQuickStart} />
            </TabsContent>
            
            <TabsContent value="premium" className="mt-8">
              <PremiumFeatures
                onFeatureSelect={(feature) => {
                  const prompts = {
                    'advanced-coding': 'Soy un desarrollador senior y necesito ayuda con arquitectura de software compleja',
                    'data-analysis': 'Necesito realizar análisis avanzado de datos con visualizaciones profesionales',
                    'creative-design': 'Quiero crear un diseño de interfaz moderna y sistema de branding completo',
                    'multilingual': 'Necesito comunicación y traducción profesional en múltiples idiomas',
                    'document-processing': 'Requiero análisis y generación de documentos técnicos complejos',
                    'real-time-web': 'Necesito búsqueda e investigación de información actual en tiempo real'
                  };
                  onQuickStart(prompts[feature as keyof typeof prompts] || 'Hola, soy un usuario premium de Orzion');
                }}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 Orzion AI. Potenciado por la tecnología más avanzada de inteligencia artificial.
          </p>
        </div>
      </div>
    </div>
  );
}