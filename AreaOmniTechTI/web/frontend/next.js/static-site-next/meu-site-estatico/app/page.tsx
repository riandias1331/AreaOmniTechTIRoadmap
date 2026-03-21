export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 text-center">
        Olá, eu sou o Rian!
      </h1>
      <p className="text-xl md:text-2xl mb-12 text-center max-w-2xl">
        Desenvolvedor Full Stack | Belo Horizonte, MG
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition">
          <h2 className="text-2xl font-semibold mb-4">Projetos</h2>
          <p>Conversor de moedas MERN, APIs Spring Boot, automações Python...</p>
        </div>

        <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-green-500 transition">
          <h2 className="text-2xl font-semibold mb-4">Habilidades</h2>
          <p>Next.js, React, Node, Python, Java, Docker, Git...</p>
        </div>

        <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition">
          <h2 className="text-2xl font-semibold mb-4">Contato</h2>
          <p>@RianDia30428821 no X • rian@email.com</p>
        </div>
      </div>

      <footer className="mt-16 text-gray-400">
        Feito com Next.js • Exportado estático • 2026
      </footer>
    </main>
  );
}

// Essa página será 100% estática (SSG por default no App Router)
export const dynamic = 'force-static'; // opcional, reforça que é static