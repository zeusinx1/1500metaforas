import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BookOpen, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Layers, 
  ArrowRight,
  CheckCircle2,
  FileText
} from "lucide-react";

export default function Home() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary selection:text-white">
      {/* 1. HERO / FIRST FOLD */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12" data-testid="section-hero">
        <motion.div 
          className="lg:w-1/2 flex flex-col items-start text-left"
          initial="hidden"
          animate="show"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/15 text-secondary-foreground text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Biblioteca Premium de Metáforas</span>
          </motion.div>
          <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
            1.500 Metáforas Terapêuticas Ilustradas Para Transformar Emoções Difíceis em Clareza, Reflexão e Ação Dentro da Sessão
          </motion.h1>
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Use páginas ilustradas com história, moral terapêutica e exercício prático para tornar suas sessões mais claras, profundas e memoráveis.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full w-full sm:w-auto shadow-lg hover:shadow-xl transition-all" data-testid="button-hero-cta">
              Quero Acessar as 1.500 Metáforas Ilustradas
            </Button>
            <p className="text-sm text-muted-foreground flex flex-col sm:flex-row gap-2 mt-2 sm:mt-0" data-testid="text-hero-microcopy">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Acesso digital imediato</span>
              <span className="hidden sm:inline">·</span>
              <span className="flex items-center gap-1"><FileText className="w-4 h-4 text-primary" /> Material em PDF</span>
            </p>
          </motion.div>
          <motion.p variants={fadeIn} className="text-sm text-muted-foreground mt-2">
            Uso em sessões presenciais ou online
          </motion.p>
        </motion.div>
        <motion.div 
          className="lg:w-1/2 relative w-full aspect-video lg:aspect-square"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-3xl -rotate-3 transform scale-105 -z-10"></div>
          <img 
            src="/images/hero-mockup.png" 
            alt="Livro ilustrado aberto mostrando uma metáfora terapêutica em estilo aquarela suave" 
            className="w-full h-full object-cover rounded-3xl shadow-2xl border border-border/50"
            data-testid="img-hero-mockup"
          />
        </motion.div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section className="py-24 bg-muted/30 px-6 lg:px-8" data-testid="section-problem">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Quando a emoção é difícil demais para explicar, a sessão pode travar.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed">
              Muitas pessoas sabem que estão sentindo algo intenso, mas não conseguem transformar aquilo em palavras. A raiva vira silêncio. A ansiedade vira confusão. A tristeza vira bloqueio. A frustração aparece como resistência.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              "Quando o paciente diz: 'não sei explicar'",
              "Quando a criança ou adolescente não consegue nomear a emoção",
              "Quando a conversa fica abstrata demais",
              "Quando o profissional precisa de um exemplo simples para gerar reflexão",
              "Quando falta um exercício prático para fechar a sessão com clareza"
            ].map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-card rounded-2xl shadow-sm border border-border"
              >
                <div className="mt-1 bg-destructive/10 p-2 rounded-full text-destructive shrink-0">
                  <div className="w-2 h-2 rounded-full bg-destructive"></div>
                </div>
                <p className="text-card-foreground font-medium">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BIG IDEA SECTION */}
      <section className="py-24 px-6 lg:px-8 max-w-5xl mx-auto" data-testid="section-big-idea">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="md:w-2/3">
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-6 text-primary">
              Uma imagem terapêutica pode abrir caminhos que a explicação sozinha não alcança.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed mb-6">
              A maioria das pessoas não trava porque não quer mudar. Muitas vezes, elas travam porque ainda não conseguem transformar o que sentem em algo claro, visível e compreensível. 
            </motion.p>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed">
              Por isso, as metáforas ilustradas funcionam como uma ponte: elas tornam emoções abstratas mais simples de observar, conversar e transformar em ação prática.
            </motion.p>
          </div>
          <motion.div variants={fadeIn} className="md:w-1/3 p-8 bg-secondary/10 rounded-3xl border border-secondary/20 relative">
            <div className="absolute -top-4 -left-4 text-6xl text-secondary/30 font-serif leading-none">"</div>
            <p className="text-xl font-serif italic text-foreground relative z-10 leading-relaxed">
              Quando a emoção é confusa demais para ser explicada em palavras, uma imagem terapêutica pode abrir o caminho para o insight.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 4. UNIQUE MECHANISM */}
      <section className="py-24 bg-card border-y border-border px-6 lg:px-8" data-testid="section-mechanism">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <motion.span variants={fadeIn} className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
              Método Ponte Visual Terapêutica
            </motion.span>
            <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Conheça o Método Ponte Visual Terapêutica
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-muted-foreground">
              O Método Ponte Visual Terapêutica foi criado para ajudar profissionais a conduzirem reflexões emocionais de forma mais clara, visual e aplicável.
            </motion.p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              className="lg:w-1/2 w-full"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="/images/mechanism.png" 
                alt="Ilustração do método ponte visual mostrando uma transição entre tempestade e calmaria" 
                className="w-full rounded-3xl shadow-xl border border-border"
                data-testid="img-mechanism"
              />
            </motion.div>

            <div className="lg:w-1/2 w-full space-y-8">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted/50 p-3 rounded-lg overflow-x-auto whitespace-nowrap mb-8 border border-border/50">
                <span>emoção difícil</span> <ArrowRight className="w-4 h-4 shrink-0 text-primary" /> 
                <span>imagem compreensível</span> <ArrowRight className="w-4 h-4 shrink-0 text-primary" /> 
                <span>reflexão guiada</span> <ArrowRight className="w-4 h-4 shrink-0 text-primary" /> 
                <span>exercício prático</span>
              </div>

              {[
                { title: "História Visual", desc: "A metáfora apresenta uma situação simples e simbólica, facilitando a identificação sem confronto direto.", icon: BookOpen },
                { title: "Moral Terapêutica", desc: "A mensagem ajuda a organizar o insight e transformar a história em reflexão emocional.", icon: Sparkles },
                { title: "Aplicação Prática", desc: "O profissional entende em que tipo de demanda aquela metáfora pode ser usada.", icon: Layers },
                { title: "Exercício Guiado", desc: "A reflexão se transforma em uma pergunta, tarefa ou ação prática para usar na sessão ou depois dela.", icon: CheckCircle2 }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-1 shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REAL PAGES / PROOF SECTION */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto" data-testid="section-proof">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Veja por dentro das metáforas terapêuticas ilustradas
          </motion.h2>
          <motion.p variants={fadeIn} className="text-lg text-muted-foreground">
            Cada página foi pensada para ser simples, visual e prática, permitindo que o profissional use a metáfora como apoio em sessões, atividades, grupos ou processos de educação emocional.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { img: "sample-1.png", theme: "Ansiedade", desc: "História curta para gerar identificação" },
            { img: "sample-2.png", theme: "Raiva", desc: "Moral terapêutica para estimular reflexão" },
            { img: "sample-3.png", theme: "Autoestima", desc: "Exercício guiado para aprofundar o insight" },
            { img: "sample-1.png", theme: "Limites", desc: "História visual para facilitar o diálogo" },
            { img: "sample-2.png", theme: "Tristeza", desc: "Aplicação prática para uso em sessão" },
            { img: "sample-3.png", theme: "Autocuidado", desc: "Reflexão guiada passo a passo" }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="overflow-hidden border-border/60 hover:shadow-lg transition-shadow bg-card h-full flex flex-col">
                <div className="aspect-square relative overflow-hidden bg-muted/20">
                  <img src={`/images/${card.img}`} alt={`Exemplo de página sobre ${card.theme}`} className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    {card.theme}
                  </div>
                </div>
                <CardContent className="p-6 flex-grow flex items-center justify-center text-center">
                  <p className="text-muted-foreground font-medium">{card.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. "FOR WHOM" SECTION */}
      <section className="py-24 bg-primary text-primary-foreground px-6 lg:px-8" data-testid="section-for-whom">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center max-w-3xl mx-auto"
          >
            Criado para profissionais que trabalham com emoções, comportamento e desenvolvimento humano
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 p-8 rounded-3xl border border-primary-foreground/20 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">1</div>
                Para psicólogos e terapeutas
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed text-lg">
                Use as metáforas como apoio visual em sessões individuais ou em grupo, ajudando o paciente a compreender emoções, padrões, conflitos internos, limites, perdas, ansiedade, autoestima e relações de forma mais clara e menos defensiva.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 p-8 rounded-3xl border border-primary-foreground/20 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">2</div>
                Para psicopedagogos e educadores emocionais
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed text-lg">
                Use as histórias ilustradas para trabalhar sentimentos, comportamento, convivência, autorregulação, frustração, empatia e comunicação emocional de forma mais didática, acessível e participativa.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto border-t border-primary-foreground/20 pt-12"
          >
            <p className="text-xl md:text-2xl font-serif italic text-primary-foreground/90">
              "Se você trabalha ajudando pessoas a entenderem melhor o que sentem, este material foi criado para transformar emoções difíceis em imagens simples, conversas profundas e exercícios práticos."
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. BENEFITS SECTION */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto" data-testid="section-benefits">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Com este material, você poderá conduzir sessões e atividades com mais clareza, profundidade e praticidade
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Facilitar conversas difíceis", desc: "Use histórias visuais para abrir diálogos sobre emoções que muitas pessoas têm dificuldade de explicar.", icon: MessageCircle },
            { title: "Reduzir resistência emocional", desc: "A metáfora permite que a pessoa se reconheça na história sem se sentir diretamente confrontada.", icon: ShieldCheck },
            { title: "Tornar a reflexão mais memorável", desc: "Imagens e histórias são mais fáceis de lembrar do que explicações abstratas.", icon: Sparkles },
            { title: "Economizar tempo de preparação", desc: "Tenha páginas prontas para consultar e usar, sem precisar criar exemplos e exercícios do zero.", icon: Clock },
            { title: "Levar a sessão para a prática", desc: "Cada metáfora acompanha exercício para transformar insight em ação.", icon: CheckCircle2 },
            { title: "Usar em diferentes contextos", desc: "Aplique em sessões presenciais, online, grupos, oficinas, atividades escolares e educação emocional.", icon: Layers }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card p-8 rounded-3xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary-foreground mb-6">
                <benefit.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. WHAT YOU GET & 9. 15 VOLUMES */}
      <section className="py-24 bg-muted/40 border-t border-border px-6 lg:px-8" data-testid="section-what-you-get">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                O que está incluído no 1.500 Metáforas Terapêuticas Ilustradas
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Você recebe uma biblioteca digital organizada em 15 volumes temáticos, com 100 metáforas por volume, totalizando 1.500 metáforas terapêuticas ilustradas.
              </p>
              <div className="bg-card border border-border p-6 rounded-2xl">
                <h4 className="font-semibold text-foreground mb-4">Cada página de metáfora inclui:</h4>
                <ul className="space-y-3">
                  {['Título da metáfora', 'Ilustração terapêutica', 'História curta para identificação', 'Moral terapêutica', 'Aplicação prática para o profissional', 'Exercício guiado para o paciente'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img 
                src="/images/collection.png" 
                alt="Coleção de 15 volumes de metáforas terapêuticas" 
                className="w-full rounded-3xl shadow-2xl"
                data-testid="img-collection"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-2xl md:text-3xl font-serif font-bold">15 volumes organizados por emoções e demandas terapêuticas</h3>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "Raiva e Frustração", "Medo e Insegurança", "Tristeza e Perdas", 
              "Alegria e Gratidão", "Amor e Autoestima", "Culpa e Arrependimento", 
              "Ansiedade e Preocupações", "Esperança e Propósito", "Coragem e Superação", 
              "Aceitação e Paz Interior", "Identidade e Autenticidade", "Limites e Assertividade", 
              "Relacionamentos e Conexões", "Autocuidado e Prioridades", "Perdão e Ressignificação"
            ].map((vol, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.05 }}
                className="bg-card border border-border/80 p-4 rounded-xl text-center hover:border-primary/40 hover:bg-primary/5 transition-colors cursor-default"
              >
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Volume {i + 1}</div>
                <div className="font-serif font-bold text-foreground">{vol}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOW TO USE */}
      <section className="py-24 px-6 lg:px-8 max-w-5xl mx-auto" data-testid="section-how-to-use">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center">
            Como usar as metáforas nas suas sessões ou atividades
          </motion.h2>

          <div className="relative">
            <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-border hidden md:block"></div>
            
            <div className="space-y-12">
              {[
                { title: "Escolha o tema emocional", desc: "Selecione o volume mais alinhado à demanda: raiva, ansiedade, medo, autoestima, limites ou outro tema." },
                { title: "Apresente a metáfora", desc: "Leia a história ou mostre a página ilustrada para a pessoa." },
                { title: "Conduza a reflexão", desc: "Use a moral terapêutica para abrir uma conversa mais profunda." },
                { title: "Aplique o exercício", desc: "Finalize com uma pergunta ou atividade prática para transformar o insight em ação." }
              ].map((step, i) => (
                <motion.div variants={fadeIn} key={i} className="flex flex-col md:flex-row gap-6 md:gap-12 relative">
                  <div className="md:w-16 flex-shrink-0 flex justify-start md:justify-center relative z-10">
                    <div className="w-16 h-16 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center text-2xl font-bold font-serif shadow-sm">
                      {i + 1}
                    </div>
                  </div>
                  <div className="md:pt-4 bg-card md:bg-transparent p-6 md:p-0 rounded-2xl border md:border-none border-border">
                    <h3 className="text-2xl font-bold font-serif mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-lg">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 11. PROOF / TANGIBILITY & 12. BONUSES */}
      <section className="py-24 bg-secondary/10 border-y border-secondary/20 px-6 lg:px-8" data-testid="section-bonuses">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border border-border mb-20 text-center max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">Não é um arquivo solto. É uma biblioteca visual pronta para consulta e aplicação.</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Você poderá acessar o material digitalmente, consultar por tema e usar as páginas como apoio visual em atendimentos presenciais, online ou atividades guiadas.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
              {['15 volumes temáticos', '1.500 páginas ilustradas', 'Acesso digital imediato', 'Uso presencial e online', 'PDF de alta qualidade'].map((feature, i) => (
                <span key={i} className="bg-muted text-muted-foreground px-4 py-2 rounded-full border border-border/50">{feature}</span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Além das 1.500 metáforas, você também recebe:</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Guia Rápido de Aplicação das Metáforas em Sessão", desc: "Um material simples para entender como escolher, apresentar e conduzir uma metáfora terapêutica." },
              { num: "02", title: "Roteiro de Perguntas Reflexivas", desc: "Perguntas prontas para aprofundar a conversa depois de apresentar uma metáfora." },
              { num: "03", title: "Checklist de Escolha da Metáfora Ideal", desc: "Uma ferramenta para ajudar o profissional a escolher a metáfora mais adequada conforme a demanda emocional." }
            ].map((bonus, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-accent/10 border border-accent/20 p-8 rounded-3xl relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 text-8xl font-serif font-bold text-accent/10 pointer-events-none select-none">
                  {bonus.num}
                </div>
                <div className="bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-full inline-block mb-6">
                  Bônus {bonus.num}
                </div>
                <h3 className="text-xl font-bold font-serif mb-4 relative z-10">{bonus.title}</h3>
                <p className="text-muted-foreground relative z-10">{bonus.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. OFFER / PRICING & 14. GUARANTEE */}
      <section className="py-24 px-6 lg:px-8" data-testid="section-offer">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card rounded-[2.5rem] shadow-xl border border-border p-8 md:p-12 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Acesse agora sua biblioteca com 1.500 metáforas terapêuticas ilustradas</h2>
              <p className="text-lg text-muted-foreground">Tudo o que você precisa para tornar suas sessões mais visuais e profundas.</p>
            </div>

            <div className="bg-muted/30 rounded-2xl p-6 md:p-8 mb-10 border border-border/50">
              <ul className="space-y-4">
                {[
                  "1.500 metáforas terapêuticas ilustradas",
                  "15 volumes temáticos",
                  "Páginas com história, moral, aplicação e exercício",
                  "Material em PDF",
                  "Uso presencial ou online",
                  "Acesso vitalício",
                  "3 bônus de aplicação exclusivos"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-10 py-8 rounded-full w-full shadow-lg hover:shadow-xl transition-all" data-testid="button-offer-cta">
                Quero Acessar o Material Agora
              </Button>
              <div className="flex items-center justify-center gap-4 mt-6 text-sm text-muted-foreground font-medium flex-wrap">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Compra segura</span>
                <span className="hidden sm:inline">·</span>
                <span>Acesso digital</span>
                <span className="hidden sm:inline">·</span>
                <span>Garantia de satisfação</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 flex flex-col md:flex-row items-center gap-8 bg-card border border-border rounded-3xl p-8"
          >
            <div className="w-24 h-24 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center text-secondary border border-secondary/30">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold mb-3">Teste o material sem risco</h3>
              <p className="text-muted-foreground leading-relaxed">
                Acesse o conteúdo, veja as páginas, explore os módulos e avalie se o material faz sentido para sua prática profissional. Se dentro do prazo de garantia você entender que ele não é para você, basta solicitar o reembolso conforme as condições da plataforma.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 15. NOT FOR EVERYONE & 16. FAQ */}
      <section className="py-24 bg-muted/30 border-t border-border px-6 lg:px-8" data-testid="section-faq">
        <div className="max-w-4xl mx-auto space-y-24">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-serif font-bold mb-6 text-foreground/80">Este material não é para todo mundo</h2>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base max-w-3xl mx-auto">
              Este material não substitui formação profissional, diagnóstico, psicoterapia ou acompanhamento especializado. Ele também não promete cura, resultado imediato ou transformação sem condução adequada. Ele foi criado como um recurso complementar para profissionais que já conduzem atendimentos, atividades educativas ou processos de desenvolvimento emocional e desejam tornar suas explicações mais visuais, práticas e acessíveis.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-10 text-center">Perguntas Frequentes</h2>
            
            <Accordion type="single" collapsible className="w-full bg-card rounded-2xl border border-border px-6 py-2 shadow-sm">
              {[
                { q: "Esse material substitui atendimento psicológico ou formação profissional?", a: "Não. Ele é um recurso complementar de apoio visual, reflexivo e educativo." },
                { q: "Posso usar em atendimentos online?", a: "Sim. Você pode compartilhar a tela, apresentar a página durante a sessão ou usar a metáfora como base para conversa." },
                { q: "Posso imprimir as páginas?", a: "Sim, desde que seja para uso próprio em seus atendimentos ou atividades." },
                { q: "Serve para crianças e adolescentes?", a: "Sim. Muitas metáforas podem ser adaptadas para crianças, adolescentes e adultos, especialmente em contextos de educação emocional, psicopedagogia e desenvolvimento emocional." },
                { q: "É indicado apenas para psicólogos?", a: "Não. O material foi pensado principalmente para psicólogos, terapeutas, psicopedagogos e educadores emocionais." },
                { q: "Como recebo o material?", a: "O acesso é digital, em PDF, liberado após a confirmação da compra." },
                { q: "As metáforas vêm organizadas por tema?", a: "Sim. O conteúdo é dividido em 15 volumes temáticos, facilitando a escolha da metáfora conforme a demanda." },
                { q: "Preciso criar os exercícios?", a: "Não. Cada página já acompanha um exercício prático." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} data-testid={`faq-item-${i}`}>
                  <AccordionTrigger className="text-left font-medium hover:text-primary transition-colors text-lg py-5">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

        </div>
      </section>

      {/* 17. EMOTIONAL CLOSE */}
      <section className="py-24 px-6 lg:px-8 bg-primary text-primary-foreground text-center" data-testid="section-close">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">
            Quando a pessoa entende o que sente, a mudança começa a ficar possível.
          </h2>
          <p className="text-xl text-primary-foreground/90 leading-relaxed mb-12 max-w-3xl mx-auto font-light">
            Uma boa metáfora pode transformar uma emoção confusa em uma imagem clara. Pode abrir uma conversa difícil. Pode ajudar o paciente, aluno ou participante a enxergar algo que antes parecia impossível de explicar. Com as 1.500 Metáforas Terapêuticas Ilustradas, você terá uma biblioteca pronta para apoiar esse processo com mais clareza, sensibilidade e prática.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-xl px-12 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all" data-testid="button-final-cta">
            Quero Acessar as 1.500 Metáforas Agora
          </Button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center text-sm text-muted-foreground border-t border-border bg-card">
        <p className="mb-2">1.500 Metáforas Terapêuticas Ilustradas</p>
        <p>© {new Date().getFullYear()} - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
