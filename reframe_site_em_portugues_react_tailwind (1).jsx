import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ReframeSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Cabeçalho */}
      <header className="p-6 flex justify-between items-center shadow-md bg-white">
        <h1 className="text-2xl font-bold text-blue-700">Reframe</h1>
        <nav className="space-x-6 hidden md:block">
          <a href="#home" className="hover:text-blue-700">Início</a>
          <a href="#como-funciona" className="hover:text-blue-700">Como Funciona</a>
          <a href="#planos" className="hover:text-blue-700">Planos</a>
          <a href="#blog" className="hover:text-blue-700">Blog</a>
          <a href="#contato" className="hover:text-blue-700">Contato</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="text-center py-24 px-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold mb-4 text-blue-800">
          Redescubra o controle — pare de beber com apoio científico
        </motion.h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
          O Reframe ajuda você a reduzir ou parar o consumo de álcool com base em métodos comprovados da neurociência e terapia cognitivo-comportamental (TCC).
        </p>
        <Button className="bg-blue-700 text-white text-lg px-6 py-3 rounded-full hover:bg-blue-800 transition">
          Comece Agora
        </Button>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-20 bg-blue-50 text-center">
        <h3 className="text-3xl font-semibold text-blue-800 mb-10">Como o Reframe Funciona</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Programa Estruturado",
              desc: "Acompanhe tarefas e reflexões diárias em um programa de 160 dias baseado em ciência.",
            },
            {
              title: "Suporte e Comunidade",
              desc: "Participe de uma comunidade privada com pessoas que estão na mesma jornada.",
            },
            {
              title: "Resultados Reais",
              desc: "> 90% dos usuários relatam melhora significativa em apenas 3 meses.",
            },
          ].map((item, i) => (
            <Card key={i} className="shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-24 text-center">
        <h3 className="text-3xl font-semibold text-blue-800 mb-10">Escolha seu Plano</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            {
              nome: "Iniciante",
              preco: "R$ 39,90/mês",
              beneficios: ["Acesso ao programa diário", "Desafios e reflexões", "Suporte básico"],
              link: "https://pay.kiwify.com.br/checkout-iniciante",
            },
            {
              nome: "Avançado",
              preco: "R$ 79,90/mês",
              beneficios: ["Tudo do plano Iniciante", "Acesso à comunidade", "Acompanhamento semanal"],
              link: "https://pay.kiwify.com.br/checkout-avancado",
            },
            {
              nome: "Premium",
              preco: "R$ 149,90/mês",
              beneficios: ["Tudo do plano Avançado", "Coaching personalizado", "Conteúdo exclusivo"],
              link: "https://pay.kiwify.com.br/checkout-premium",
            },
          ].map((plano, i) => (
            <Card key={i} className="shadow-xl rounded-2xl border border-gray-200">
              <CardContent className="p-8">
                <h4 className="text-2xl font-bold text-blue-700 mb-2">{plano.nome}</h4>
                <p className="text-xl font-semibold mb-6">{plano.preco}</p>
                <ul className="text-left text-gray-600 mb-6">
                  {plano.beneficios.map((b, j) => (
                    <li key={j} className="mb-2">• {b}</li>
                  ))}
                </ul>
                <a href={plano.link} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-blue-700 text-white hover:bg-blue-800">Assinar com Kiwify</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Página de Confirmação */}
      <section id="obrigado" className="py-24 text-center bg-green-50">
        <h3 className="text-3xl font-semibold text-green-700 mb-6">🎉 Obrigado pela sua assinatura!</h3>
        <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
          Sua compra foi confirmada e seu acesso ao programa Reframe está liberado. Você receberá um e-mail com todas as instruções para começar sua jornada.
        </p>
        <Button className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700">
          Acessar Minha Conta
        </Button>
      </section>

      {/* Página de Erro/Cancelamento */}
      <section id="erro" className="py-24 text-center bg-red-50">
        <h3 className="text-3xl font-semibold text-red-700 mb-6">❌ Pagamento não concluído</h3>
        <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
          Ocorreu um problema ou o pagamento foi cancelado. Não se preocupe, você pode tentar novamente quando quiser.
        </p>
        <a href="#planos">
          <Button className="bg-red-600 text-white px-6 py-3 rounded-full hover:bg-red-700">
            Voltar aos Planos
          </Button>
        </a>
      </section>

      {/* Blog */}
      <section id="blog" className="py-20 bg-blue-50 text-center">
        <h3 className="text-3xl font-semibold text-blue-800 mb-10">Conteúdo e Dicas</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">Artigo {i}</h4>
                <p className="text-gray-600 mb-4">
                  Estratégias científicas para manter a sobriedade e lidar com gatilhos diários.
                </p>
                <Button className="bg-blue-700 text-white hover:bg-blue-800">Ler mais</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 text-center">
        <h3 className="text-3xl font-semibold text-blue-800 mb-6">Entre em Contato</h3>
        <p className="text-gray-600 mb-8">Tem dúvidas? Fale com nossa equipe de suporte e obtenha ajuda personalizada.</p>
        <Button className="bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-800">Falar com Suporte</Button>
      </section>

      {/* Rodapé */}
      <footer className="bg-blue-800 text-white text-center py-6 mt-10">
        <p>© {new Date().getFullYear()} Reframe Brasil — Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
