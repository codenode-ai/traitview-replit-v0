import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartBar, Users, ClipboardList, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center">
              <ChartBar className="text-primary-foreground w-8 h-8" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            TraitView
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Plataforma completa para avaliações comportamentais empresariais. 
            Crie, aplique e analise testes de personalidade com facilidade.
          </p>
          <Link href="/login">
            <Button 
              size="lg" 
              className="px-8 py-3 text-lg"
              data-testid="login-button"
            >
              Fazer Login
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader className="text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <CardTitle>Gestão de Colaboradores</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Gerencie facilmente seus funcionários e organize por departamentos
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <ClipboardList className="w-12 h-12 text-primary mx-auto mb-4" />
              <CardTitle>Biblioteca de Testes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Acesse testes pré-construídos ou crie seus próprios testes customizados
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
              <CardTitle>Análises Detalhadas</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Visualize resultados com gráficos e relatórios profissionais
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <ChartBar className="w-12 h-12 text-primary mx-auto mb-4" />
              <CardTitle>Dashboard Intuitivo</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Acompanhe métricas e progress em tempo real
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pronto para começar?
          </h2>
          <p className="text-gray-600 mb-8">
            Acesse sua conta e comece a criar avaliações comportamentais hoje mesmo.
          </p>
          <Link href="/login">
            <Button 
              size="lg" 
              data-testid="login-button-footer"
            >
              Acessar Plataforma
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
