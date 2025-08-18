import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChartBar, Users, ClipboardList, TrendingUp } from "lucide-react"
import { useAuthContext } from "@/contexts/AuthContext"

export default function Landing() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState("")
  const { signIn, signUp } = useAuthContext()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    try {
      if (isSignUp) {
        await signUp(email, password)
      } else {
        await signIn(email, password)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    }
  }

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
        </div>

        <div className="max-w-md mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle>{isSignUp ? "Criar Conta" : "Entrar"}</CardTitle>
              <CardDescription>
                {isSignUp 
                  ? "Crie uma conta para acessar a plataforma" 
                  : "Faça login para acessar sua conta"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAuth} className="space-y-4">
                {error && (
                  <div className="text-red-500 text-sm">{error}</div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  {isSignUp ? "Criar Conta" : "Entrar"}
                </Button>
              </form>
              <div className="mt-4 text-center">
                <Button
                  variant="link"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-sm"
                >
                  {isSignUp
                    ? "Já tem uma conta? Faça login"
                    : "Não tem conta? Crie uma"}
                </Button>
              </div>
            </CardContent>
          </Card>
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
        </div>
      </div>
    </div>
  )
}