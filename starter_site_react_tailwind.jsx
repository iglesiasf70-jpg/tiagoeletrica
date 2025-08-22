import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, Sparkles, Rocket, Globe2, Mail, Phone, MapPin } from "lucide-react";

export default function StarterSite() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const features = [
    { icon: Globe2, title: "Rápido e Responsivo", desc: "Layout moderno que se adapta a qualquer tela." },
    { icon: Rocket, title: "Performance", desc: "Componentes enxutos e animações suaves com Framer Motion." },
    { icon: Sparkles, title: "Design Limpo", desc: "Tipografia legível e espaçamento confortável." },
  ];

  const plans = [
    { name: "Básico", price: "R$ 0", perks: ["1 página", "Contato por e‑mail", "Suporte comunitário"] },
    { name: "Pro", price: "R$ 49/mês", perks: ["Até 5 páginas", "Componentes premium", "Prioridade no suporte"] },
    { name: "Empresa", price: "Sob consulta", perks: ["Páginas ilimitadas", "Integrações", "SLA dedicado"] },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Obrigado, ${name || "visitante"}! Entraremos em contato pelo e‑mail: ${email}.`);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#home" className="font-extrabold tracking-tight text-xl">SeuSite<span className="text-slate-500">.dev</span></a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:text-slate-500">Recursos</a>
            <a href="#pricing" className="hover:text-slate-500">Planos</a>
            <a href="#contact" className="hover:text-slate-500">Contato</a>
          </nav>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-2xl">Entrar</Button>
            <Button className="rounded-2xl">Começar</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Crie sites bonitos <span className="text-slate-500">em minutos</span>
            </h1>
            <p className="text-lg text-slate-600">
              Um template React + Tailwind pronto para publicar. Personalize textos, cores e imagens e lance seu projeto agora mesmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="h-12 rounded-2xl">Publicar agora</Button>
              <Button variant="outline" className="h-12 rounded-2xl">Ver demonstração</Button>
            </div>
            <div className="text-sm text-slate-500">Sem dependências complexas. Design acessível e SEO‑ready.</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>Prévia do seu site</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video w-full rounded-xl border grid place-items-center text-center p-6">
                  <div>
                    <h3 className="text-2xl font-bold">Landing Page</h3>
                    <p className="text-slate-600">Substitua este bloco por um screenshot ou ilustração do seu produto.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Tudo o que você precisa</h2>
            <p className="text-slate-600 mt-2">Comece simples e evolua quando quiser.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                <Card className="rounded-2xl h-full">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <f.icon className="w-6 h-6" />
                    <CardTitle>{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Planos para todos</h2>
          <p className="text-slate-600 mt-2">Escolha o melhor para o seu momento.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <Card className="rounded-2xl h-full">
                <CardHeader>
                  <CardTitle className="flex items-baseline justify-between">
                    <span>{p.name}</span>
                    <span className="text-xl font-extrabold">{p.price}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-slate-700">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2"><Check className="w-4 h-4" />{perk}</li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 rounded-2xl">Escolher</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Fale com a gente</h2>
            <p className="text-slate-600 mb-6">Tem um projeto em mente? Envie uma mensagem e retornamos em breve.</p>
            <div className="space-y-2 text-slate-700">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> contato@seusite.dev</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> (11) 99999‑9999</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> São Paulo, Brasil</p>
            </div>
          </div>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Envie uma mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} />
                <Input type="email" placeholder="Seu e‑mail" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Textarea rows={5} placeholder="Conte um pouco do seu projeto" value={message} onChange={(e) => setMessage(e.target.value)} />
                <Button type="submit" className="rounded-2xl">Enviar</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-10 text-sm text-slate-500">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} SeuSite.dev — Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-700">Recursos</a>
            <a href="#pricing" className="hover:text-slate-700">Planos</a>
            <a href="#contact" className="hover:text-slate-700">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
