import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Gamepad2, Download, Star, Users, Trophy, Play, Github, Twitter, Youtube, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function GamingLandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Gamepad2 className="h-8 w-8 text-red-500" />
            <span className="text-xl font-bold">GameStudio</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#games" className="text-gray-300 hover:text-white transition-colors">
              Jogos
            </Link>
            <Link href="#about" className="text-gray-300 hover:text-white transition-colors">
              Sobre
            </Link>
            <Link href="#contact" className="text-gray-300 hover:text-white transition-colors">
              Contato
            </Link>
          </nav>

          <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
            Download
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-gray-950 to-orange-900/20" />
        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-red-500/20 text-red-300 border-red-500/30">🎮 Novos jogos disponíveis</Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-red-400 via-white to-orange-400 bg-clip-text text-transparent">
              Experiências Épicas
              <br />
              Te Aguardam
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Descubra mundos incríveis, desafios únicos e aventuras inesquecíveis nos nossos jogos indie desenvolvidos
              com paixão.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                <Play className="mr-2 h-5 w-5" />
                Jogar Agora
              </Button>
              <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                <Download className="mr-2 h-5 w-5" />
                Download Grátis
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section id="games" className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Jogos em Destaque</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore nossa coleção de jogos únicos, cada um com sua própria personalidade e desafios.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Game 1 */}
            <Card className="bg-gray-800 border-gray-700 overflow-hidden group hover:border-red-500/50 transition-all duration-300">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Cyber Quest"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-green-500 text-white">Novo</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Cyber Quest</h3>
                <p className="text-gray-400 mb-4">
                  Uma aventura cyberpunk em um mundo futurista cheio de mistérios e tecnologia avançada.
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      4.8
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      12k
                    </span>
                  </div>
                  <Badge variant="outline" className="border-red-500 text-red-400">
                    RPG
                  </Badge>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">Jogar Agora</Button>
              </CardContent>
            </Card>

            {/* Game 2 */}
            <Card className="bg-gray-800 border-gray-700 overflow-hidden group hover:border-green-500/50 transition-all duration-300">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Mystic Realms"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-purple-500 text-white">Popular</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Mystic Realms</h3>
                <p className="text-gray-400 mb-4">
                  Explore reinos mágicos e desvende segredos ancestrais nesta aventura fantástica.
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      4.9
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      25k
                    </span>
                  </div>
                  <Badge variant="outline" className="border-green-500 text-green-400">
                    Aventura
                  </Badge>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">Jogar Agora</Button>
              </CardContent>
            </Card>

            {/* Game 3 */}
            <Card className="bg-gray-800 border-gray-700 overflow-hidden group hover:border-orange-500/50 transition-all duration-300">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Speed Racer"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-orange-500 text-white">Arcade</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Speed Racer</h3>
                <p className="text-gray-400 mb-4">
                  Corridas em alta velocidade com carros personalizáveis e pistas desafiadoras.
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      4.7
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      8k
                    </span>
                  </div>
                  <Badge variant="outline" className="border-orange-500 text-orange-400">
                    Corrida
                  </Badge>
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">Jogar Agora</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-red-400 mb-2">50k+</div>
              <div className="text-gray-400">Jogadores Ativos</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">15</div>
              <div className="text-gray-400">Jogos Lançados</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2">4.8</div>
              <div className="text-gray-400">Avaliação Média</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">100+</div>
              <div className="text-gray-400">Prêmios</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Criando Experiências
                <span className="text-red-400"> Inesquecíveis</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Somos um estúdio indie apaixonado por criar jogos únicos que conectam jogadores ao redor do mundo. Cada
                projeto é desenvolvido com atenção aos detalhes e foco na diversão.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  <span>Múltiplos prêmios de design e inovação</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-green-500" />
                  <span>Comunidade ativa de mais de 50k jogadores</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Gamepad2 className="h-6 w-6 text-red-500" />
                  <span>5 anos de experiência em desenvolvimento</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Game Development"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Fique por Dentro das Novidades</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Receba atualizações sobre novos lançamentos, eventos especiais e conteúdo exclusivo.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <Input
              type="email"
              placeholder="Seu melhor email"
              className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
            />
            <Button className="bg-red-600 hover:bg-red-700">
              <Mail className="mr-2 h-4 w-4" />
              Inscrever
            </Button>
          </div>
        </div>
      </footer>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Gamepad2 className="h-6 w-6 text-red-500" />
                <span className="text-lg font-bold">GameStudio</span>
              </div>
              <p className="text-gray-400 mb-4">Criando experiências de jogo únicas e memoráveis desde 2019.</p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Youtube className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white">
                  <Github className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Jogos</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Cyber Quest
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Mystic Realms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Speed Racer
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Todos os Jogos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Central de Ajuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contato
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Bug Report
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Comunidade
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Carreiras
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Imprensa
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacidade
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} GameStudio. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
