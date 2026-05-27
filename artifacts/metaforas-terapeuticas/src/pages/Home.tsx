import React, { useState } from "react";
import { motion } from "framer-motion";
import heroImage from "@assets/image_1779916666823.png";
import problemImage from "@assets/image_1779919174498.png";
import mechanismImage from "@assets/image_1779919073669.png";
import vol1 from "@assets/image_1779919276865.png";
import vol2 from "@assets/image_1779919287263.png";
import vol3 from "@assets/image_1779919296457.png";
import vol4 from "@assets/image_1779919305165.png";
import vol5 from "@assets/image_1779919314682.png";
import vol6 from "@assets/image_1779919363175.png";
import vol7 from "@assets/image_1779919383629.png";
import vol8 from "@assets/image_1779919401465.png";
import vol9 from "@assets/image_1779919414922.png";
import vol10 from "@assets/image_1779919431226.png";
import collectionImage from "@assets/image_1779919759062.png";
import vol11 from "@assets/image_1779919614055.png";
import vol12 from "@assets/image_1779919621925.png";
import vol13 from "@assets/image_1779919629254.png";
import vol14 from "@assets/image_1779919640777.png";
import vol15 from "@assets/image_1779919650779.png";
import sample1 from "@assets/image_1779918372561.png";
import sample2 from "@assets/image_1779918385064.png";
import sample3 from "@assets/image_1779918417939.png";
import sample4 from "@assets/image_1779918428704.png";
import sample5 from "@assets/image_1779918481549.png";
import sample6 from "@assets/image_1779918495293.png";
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
  FileText,
  X,
  Star
} from "lucide-react";

export default function Home() {
  const [showUpsellPopup, setShowUpsellPopup] = useState(false);

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 24 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary selection:text-white">

      {/* 1. HERO */}
      <section className="relative pt-14 pb-14 md:pt-28 md:pb-24 px-5 sm:px-8 lg:px-12 max-w-4xl mx-auto" data-testid="section-hero">
        <motion.div 
          className="flex flex-col items-center text-center"
          initial="hidden"
          animate="show"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/15 text-secondary-foreground text-xs sm:text-sm font-medium mb-5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Biblioteca Premium de Metáforas</span>
          </motion.div>

          <motion.h1 variants={fadeIn} className="text-[1.75rem] sm:text-4xl md:text-5xl font-serif font-bold text-foreground leading-[1.15] mb-5 tracking-tight">
            1.500 Metáforas Terapêuticas Ilustradas Para Transformar Emoções Difíceis em Clareza, Reflexão e Ação Dentro da Sessão
          </motion.h1>

          <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Use páginas ilustradas com história, moral terapêutica e exercício prático para tornar suas sessões mais claras, profundas e memoráveis.
          </motion.p>

          <motion.div
            className="w-full relative mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src={heroImage} 
              alt="Coleção completa de 1.500 Metáforas Terapêuticas Ilustradas em 15 volumes" 
              className="w-full rounded-2xl sm:rounded-3xl shadow-2xl border border-border/50 object-cover"
              data-testid="img-hero-mockup"
            />
          </motion.div>

          <motion.div variants={fadeIn} className="flex flex-col items-center gap-3 w-full">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 py-5 sm:px-8 sm:py-6 rounded-full w-full sm:w-auto shadow-lg hover:shadow-xl transition-all"
              data-testid="button-hero-cta"
            >
              Quero Acessar as 1.500 Metáforas Ilustradas
            </Button>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1" data-testid="text-hero-microcopy">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Acesso digital imediato</span>
              <span className="flex items-center gap-1"><FileText className="w-4 h-4 text-primary shrink-0" /> Material em PDF</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> Uso presencial ou online</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. PROBLEM */}
      <section className="py-16 md:py-24 bg-muted/30 px-5 sm:px-8 lg:px-12" data-testid="section-problem">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="text-center mb-10 md:mb-14"
          >
            <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5 leading-snug">
              Quando a emoção é difícil demais para explicar, a sessão pode travar.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Muitas pessoas sabem que estão sentindo algo intenso, mas não conseguem transformar aquilo em palavras. A raiva vira silêncio. A ansiedade vira confusão. A tristeza vira bloqueio. A frustração aparece como resistência.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <img
              src={problemImage}
              alt="Terapeuta mostrando uma metáfora ilustrada para paciente durante sessão"
              className="w-full rounded-2xl sm:rounded-3xl shadow-xl border border-border/40 object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Quando o paciente diz: 'não sei explicar'",
              "Quando a criança ou adolescente não consegue nomear a emoção",
              "Quando a conversa fica abstrata demais",
              "Quando o profissional precisa de um exemplo simples para gerar reflexão",
              "Quando falta um exercício prático para fechar a sessão com clareza"
            ].map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-3 p-5 bg-card rounded-xl shadow-sm border border-border"
              >
                <div className="mt-1.5 bg-destructive/10 p-1.5 rounded-full shrink-0">
                  <div className="w-2 h-2 rounded-full bg-destructive"></div>
                </div>
                <p className="text-card-foreground font-medium text-sm sm:text-base">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BIG IDEA */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 max-w-5xl mx-auto" data-testid="section-big-idea">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
        >
          <div className="w-full md:w-2/3">
            <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5 text-primary leading-snug">
              Uma imagem terapêutica pode abrir caminhos que a explicação sozinha não alcança.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
              A maioria das pessoas não trava porque não quer mudar. Muitas vezes, elas travam porque ainda não conseguem transformar o que sentem em algo claro, visível e compreensível.
            </motion.p>
            <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Por isso, as metáforas ilustradas funcionam como uma ponte: elas tornam emoções abstratas mais simples de observar, conversar e transformar em ação prática.
            </motion.p>
          </div>
          <motion.div variants={fadeIn} className="w-full md:w-1/3 p-6 sm:p-8 bg-secondary/10 rounded-2xl sm:rounded-3xl border border-secondary/20 relative">
            <div className="absolute -top-3 -left-2 text-5xl text-secondary/30 font-serif leading-none select-none">"</div>
            <p className="text-lg sm:text-xl font-serif italic text-foreground relative z-10 leading-relaxed">
              Quando a emoção é confusa demais para ser explicada em palavras, uma imagem terapêutica pode abrir o caminho para o insight.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 4. MECHANISM */}
      <section className="py-16 md:py-24 bg-card border-y border-border px-5 sm:px-8 lg:px-12" data-testid="section-mechanism">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12 md:mb-16 max-w-3xl mx-auto"
          >
            <motion.span variants={fadeIn} className="text-primary font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3 block">
              Método Ponte Visual Terapêutica
            </motion.span>
            <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5">
              Conheça o Método Ponte Visual Terapêutica
            </motion.h2>
            <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground">
              O Método Ponte Visual Terapêutica foi criado para ajudar profissionais a conduzirem reflexões emocionais de forma mais clara, visual e aplicável.
            </motion.p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">
            <motion.div 
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src={mechanismImage} 
                alt="Página real do produto mostrando o Método Ponte Visual Terapêutica com os 4 componentes" 
                className="w-full rounded-2xl sm:rounded-3xl shadow-xl border border-border"
                data-testid="img-mechanism"
              />
            </motion.div>

            <div className="w-full lg:w-1/2 space-y-7">
              {/* Flow steps — vertical on mobile, horizontal feel */}
              <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground bg-muted/50 p-3 rounded-lg border border-border/50">
                <span className="text-center sm:text-left">emoção difícil</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-primary hidden sm:block" />
                <span className="text-center sm:text-left">imagem compreensível</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-primary hidden sm:block" />
                <span className="text-center sm:text-left">reflexão guiada</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-primary hidden sm:block" />
                <span className="text-center sm:text-left">exercício prático</span>
              </div>

              {[
                { title: "História Visual", desc: "A metáfora apresenta uma situação simples e simbólica, facilitando a identificação sem confronto direto.", icon: BookOpen },
                { title: "Moral Terapêutica", desc: "A mensagem ajuda a organizar o insight e transformar a história em reflexão emocional.", icon: Sparkles },
                { title: "Aplicação Prática", desc: "O profissional entende em que tipo de demanda aquela metáfora pode ser usada.", icon: Layers },
                { title: "Exercício Guiado", desc: "A reflexão se transforma em uma pergunta, tarefa ou ação prática para usar na sessão ou depois dela.", icon: CheckCircle2 }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-0.5 shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <step.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REAL PAGES */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto" data-testid="section-proof">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-10 md:mb-14 max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5">
            Veja por dentro das metáforas terapêuticas ilustradas
          </motion.h2>
          <motion.p variants={fadeIn} className="text-base sm:text-lg text-muted-foreground">
            Cada página foi pensada para ser simples, visual e prática, permitindo que o profissional use a metáfora como apoio em sessões, atividades, grupos ou processos de educação emocional.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { img: sample1, theme: "Ansiedade", desc: "História curta para gerar identificação" },
            { img: sample2, theme: "Raiva", desc: "Moral terapêutica para estimular reflexão" },
            { img: sample3, theme: "Autoestima", desc: "Exercício guiado para aprofundar o insight" },
            { img: sample4, theme: "Limites", desc: "História visual para facilitar o diálogo" },
            { img: sample5, theme: "Tristeza", desc: "Aplicação prática para uso em sessão" },
            { img: sample6, theme: "Autocuidado", desc: "Reflexão guiada passo a passo" }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="overflow-hidden border-border/60 hover:shadow-lg transition-shadow bg-card h-full flex flex-col">
                <div className="relative overflow-hidden bg-muted/20">
                  <img src={card.img} alt={`Exemplo sobre ${card.theme}`} className="w-full h-auto block transition-transform hover:scale-105 duration-700" />
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
                    {card.theme}
                  </div>
                </div>
                <CardContent className="p-4 sm:p-5 flex items-center justify-center text-center">
                  <p className="text-muted-foreground font-medium text-sm">{card.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24 bg-muted/30 border-y border-border px-5 sm:px-8 lg:px-12" data-testid="section-testimonials">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-3">O que dizem os profissionais</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">Quem já usa transforma as sessões</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                quote: "As metáforas mudaram a forma como trabalho com adolescentes. Eles se identificam imediatamente com as histórias e as reflexões abrem diálogos que antes levavam meses.",
                name: "Camila R.",
                role: "Psicóloga clínica • São Paulo"
              },
              {
                quote: "Uso o material há três meses e cada volume me dá exatamente o que preciso para finalizar a sessão com clareza. A qualidade das ilustrações e dos exercícios é surpreendente.",
                name: "Thiago M.",
                role: "Terapeuta familiar • Belo Horizonte"
              },
              {
                quote: "Trabalho com grupos de desenvolvimento humano e as metáforas funcionam perfeitamente para criar conexão entre os participantes. Recomendo para qualquer profissional da área.",
                name: "Fernanda L.",
                role: "Coach e facilitadora • Curitiba"
              }
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 sm:p-7 flex flex-col gap-5 shadow-sm"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} className="w-4 h-4 text-accent fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed flex-grow">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOR WHOM */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground px-5 sm:px-8 lg:px-12" data-testid="section-for-whom">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-10 md:mb-14 text-center max-w-3xl mx-auto leading-snug"
          >
            Criado para profissionais que trabalham com emoções, comportamento e desenvolvimento humano
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8 mb-12 md:mb-16">
            {[
              {
                num: "1",
                title: "Para psicólogos e terapeutas",
                text: "Use as metáforas como apoio visual em sessões individuais ou em grupo, ajudando o paciente a compreender emoções, padrões, conflitos internos, limites, perdas, ansiedade, autoestima e relações de forma mais clara e menos defensiva."
              },
              {
                num: "2",
                title: "Para psicopedagogos e educadores emocionais",
                text: "Use as histórias ilustradas para trabalhar sentimentos, comportamento, convivência, autorregulação, frustração, empatia e comunicação emocional de forma mais didática, acessível e participativa."
              }
            ].map((block, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-primary-foreground/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-primary-foreground/20"
              >
                <h3 className="text-lg sm:text-2xl font-serif font-bold mb-3 flex items-center gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0 text-sm sm:text-base">{block.num}</div>
                  {block.title}
                </h3>
                <p className="text-primary-foreground/80 leading-relaxed text-sm sm:text-base md:text-lg">{block.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto border-t border-primary-foreground/20 pt-10 md:pt-12"
          >
            <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-primary-foreground/90 leading-relaxed">
              "Se você trabalha ajudando pessoas a entenderem melhor o que sentem, este material foi criado para transformar emoções difíceis em imagens simples, conversas profundas e exercícios práticos."
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. BENEFITS */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto" data-testid="section-benefits">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-10 md:mb-14 max-w-3xl mx-auto"
        >
          <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-snug">
            Com este material, você poderá conduzir sessões e atividades com mais clareza, profundidade e praticidade
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-secondary/20 flex items-center justify-center mb-4 sm:mb-6">
                <benefit.icon className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
              </div>
              <h3 className="text-base sm:text-xl font-bold font-serif mb-2 sm:mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. WHAT YOU GET + 9. 15 VOLUMES */}
      <section className="py-16 md:py-24 bg-muted/40 border-t border-border px-5 sm:px-8 lg:px-12" data-testid="section-what-you-get">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center mb-16 md:mb-24">
            <motion.div 
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-5 leading-snug">
                O que está incluído no 1.500 Metáforas Terapêuticas Ilustradas
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-7">
                Você recebe uma biblioteca digital organizada em 15 volumes temáticos, com 100 metáforas por volume, totalizando 1.500 metáforas terapêuticas ilustradas.
              </p>
              <div className="bg-card border border-border p-5 sm:p-6 rounded-xl sm:rounded-2xl">
                <h4 className="font-semibold text-foreground mb-4 text-sm sm:text-base">Cada página de metáfora inclui:</h4>
                <ul className="space-y-2.5 sm:space-y-3">
                  {['Título da metáfora', 'Ilustração terapêutica', 'História curta para identificação', 'Moral terapêutica', 'Aplicação prática para o profissional', 'Exercício guiado para o paciente'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0" />
                      <span className="text-sm sm:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            
            <motion.div 
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img 
                src={collectionImage}
                alt="Coleção de 15 volumes de metáforas terapêuticas" 
                className="w-full rounded-2xl sm:rounded-3xl shadow-2xl"
                data-testid="img-collection"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold">15 volumes organizados por emoções e demandas terapêuticas</h3>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              { title: "Raiva e Frustração", img: vol1 },
              { title: "Medo e Insegurança", img: vol2 },
              { title: "Tristeza e Perdas", img: vol3 },
              { title: "Alegria e Gratidão", img: vol4 },
              { title: "Amor e Autoestima", img: vol5 },
              { title: "Culpa e Arrependimento", img: vol6 },
              { title: "Ansiedade e Preocupações", img: vol7 },
              { title: "Esperança e Propósito", img: vol8 },
              { title: "Coragem e Superação", img: vol9 },
              { title: "Aceitação e Paz Interior", img: vol10 },
              { title: "Identidade e Autenticidade", img: vol11 },
              { title: "Limites e Assertividade", img: vol12 },
              { title: "Relacionamentos e Conexões", img: vol13 },
              { title: "Autocuidado e Prioridades", img: vol14 },
              { title: "Perdão e Ressignificação", img: vol15 },
            ].map((vol, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.04 }}
                className="bg-card border border-border/80 rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-md transition-all cursor-default"
              >
                {vol.img ? (
                  <img src={vol.img} alt={`Vol. ${i + 1} – ${vol.title}`} className="w-full h-auto block" />
                ) : (
                  <div className="p-3 sm:p-4 text-center h-full flex flex-col justify-center min-h-[120px]">
                    <div className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Vol. {i + 1}</div>
                    <div className="font-serif font-bold text-foreground text-xs sm:text-sm leading-snug">{vol.title}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOW TO USE */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 max-w-5xl mx-auto" data-testid="section-how-to-use">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeIn} className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-10 md:mb-14 text-center">
            Como usar as metáforas nas suas sessões ou atividades
          </motion.h2>

          <div className="relative">
            <div className="absolute left-[1.875rem] top-10 bottom-10 w-0.5 bg-border hidden md:block"></div>
            
            <div className="space-y-6 md:space-y-10">
              {[
                { title: "Escolha o tema emocional", desc: "Selecione o volume mais alinhado à demanda: raiva, ansiedade, medo, autoestima, limites ou outro tema." },
                { title: "Apresente a metáfora", desc: "Leia a história ou mostre a página ilustrada para a pessoa." },
                { title: "Conduza a reflexão", desc: "Use a moral terapêutica para abrir uma conversa mais profunda." },
                { title: "Aplique o exercício", desc: "Finalize com uma pergunta ou atividade prática para transformar o insight em ação." }
              ].map((step, i) => (
                <motion.div variants={fadeIn} key={i} className="flex flex-row gap-5 md:gap-10 relative">
                  <div className="shrink-0 flex justify-center relative z-10">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center text-lg sm:text-2xl font-bold font-serif shadow-sm">
                      {i + 1}
                    </div>
                  </div>
                  <div className="pt-2 md:pt-4 flex-1 bg-card p-4 sm:p-6 rounded-xl md:rounded-2xl border border-border">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-serif mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm sm:text-base md:text-lg">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 11. PROOF & 12. BONUSES */}
      <section className="py-16 md:py-24 bg-secondary/10 border-y border-secondary/20 px-5 sm:px-8 lg:px-12" data-testid="section-bonuses">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm border border-border mb-14 md:mb-20 text-center max-w-4xl mx-auto"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-4 md:mb-6 leading-snug">Não é um arquivo solto. É uma biblioteca visual pronta para consulta e aplicação.</h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 md:mb-8">
              Você poderá acessar o material digitalmente, consultar por tema e usar as páginas como apoio visual em atendimentos presenciais, online ou atividades guiadas.
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-medium">
              {['15 volumes temáticos', '1.500 páginas ilustradas', 'Acesso digital imediato', 'Uso presencial e online', 'PDF de alta qualidade'].map((feature, i) => (
                <span key={i} className="bg-muted text-muted-foreground px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-border/50">{feature}</span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold">Além das 1.500 metáforas, você também recebe:</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-8">
            {[
              { num: "01", title: "Guia Rápido de Aplicação das Metáforas em Sessão", desc: "Um material simples para entender como escolher, apresentar e conduzir uma metáfora terapêutica." },
              { num: "02", title: "Roteiro de Perguntas Reflexivas", desc: "Perguntas prontas para aprofundar a conversa depois de apresentar uma metáfora." },
              { num: "03", title: "Checklist de Escolha da Metáfora Ideal", desc: "Uma ferramenta para ajudar o profissional a escolher a metáfora mais adequada conforme a demanda emocional." }
            ].map((bonus, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-accent/10 border border-accent/20 p-6 sm:p-8 rounded-2xl sm:rounded-3xl relative overflow-hidden"
              >
                <div className="absolute -right-3 -top-3 text-7xl sm:text-8xl font-serif font-bold text-accent/10 pointer-events-none select-none leading-none">
                  {bonus.num}
                </div>
                <div className="bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-full inline-block mb-4 sm:mb-6">
                  Bônus {bonus.num}
                </div>
                <h3 className="text-base sm:text-xl font-bold font-serif mb-3 relative z-10">{bonus.title}</h3>
                <p className="text-muted-foreground relative z-10 text-sm sm:text-base">{bonus.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. OFFER + 14. GUARANTEE */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12" data-testid="section-offer">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-3 leading-snug">Escolha seu acesso</h2>
            <p className="text-base sm:text-lg text-muted-foreground">Acesso digital imediato após a compra.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {/* CARD BÁSICO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="bg-card rounded-2xl sm:rounded-3xl border border-border shadow-md p-6 sm:p-8 flex flex-col"
            >
              <div className="mb-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Plano Básico</span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-serif font-bold text-foreground">R$ 10</span>
                  <span className="text-muted-foreground text-sm">,00</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">pagamento único</p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "1.500 metáforas terapêuticas ilustradas",
                  "15 volumes temáticos em PDF",
                  "Acesso vitalício",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" variant="outline" onClick={() => setShowUpsellPopup(true)} className="w-full rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all font-semibold">
                Quero o Plano Básico
              </Button>
            </motion.div>

            {/* CARD COMPLETO — destaque */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="bg-primary/5 rounded-2xl sm:rounded-3xl border-2 border-primary shadow-xl p-6 sm:p-8 flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent"></div>
              <div className="absolute top-4 right-4 bg-secondary text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                Mais completo
              </div>

              <div className="mb-5 mt-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">Plano Completo</span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-serif font-bold text-primary">R$ 49</span>
                  <span className="text-primary/70 text-sm">,90</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">pagamento único</p>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "1.500 metáforas terapêuticas ilustradas",
                  "15 volumes temáticos em PDF",
                  "3 bônus de aplicação exclusivos",
                  "Atualizações futuras inclusas",
                  "Acesso vitalício",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all font-semibold" data-testid="button-offer-cta">
                Quero o Plano Completo
              </Button>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mt-6 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Compra segura</span>
            <span className="hidden sm:inline text-border">·</span>
            <span>Acesso digital imediato</span>
            <span className="hidden sm:inline text-border">·</span>
            <span>Garantia de satisfação</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 sm:mt-12 md:mt-16 flex flex-col sm:flex-row items-center gap-5 sm:gap-8 bg-card border border-border rounded-2xl sm:rounded-3xl p-6 sm:p-8"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center text-secondary border border-secondary/30">
              <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2 sm:mb-3">Teste o material sem risco</h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Acesse o conteúdo, veja as páginas, explore os módulos e avalie se o material faz sentido para sua prática profissional. Se dentro do prazo de garantia você entender que ele não é para você, basta solicitar o reembolso conforme as condições da plataforma.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 15. NOT FOR EVERYONE & 16. FAQ */}
      <section className="py-16 md:py-24 bg-muted/30 border-t border-border px-5 sm:px-8 lg:px-12" data-testid="section-faq">
        <div className="max-w-4xl mx-auto space-y-16 md:space-y-24">
          
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-xl sm:text-2xl font-serif font-bold mb-4 sm:mb-6 text-foreground/80">Este material não é para todo mundo</h2>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-3xl mx-auto">
              Este material não substitui formação profissional, diagnóstico, psicoterapia ou acompanhamento especializado. Ele também não promete cura, resultado imediato ou transformação sem condução adequada. Ele foi criado como um recurso complementar para profissionais que já conduzem atendimentos, atividades educativas ou processos de desenvolvimento emocional e desejam tornar suas explicações mais visuais, práticas e acessíveis.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-8 md:mb-10 text-center">Perguntas Frequentes</h2>
            
            <Accordion type="single" collapsible className="w-full bg-card rounded-xl sm:rounded-2xl border border-border px-4 sm:px-6 py-1 sm:py-2 shadow-sm">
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
                  <AccordionTrigger className="text-left font-medium hover:text-primary transition-colors text-sm sm:text-base md:text-lg py-4 sm:py-5 leading-snug">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4 sm:pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

        </div>
      </section>

      {/* 17. EMOTIONAL CLOSE */}
      <section className="py-16 md:py-24 px-5 sm:px-8 lg:px-12 bg-primary text-primary-foreground text-center" data-testid="section-close">
        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold mb-6 sm:mb-8 leading-snug">
            Quando a pessoa entende o que sente, a mudança começa a ficar possível.
          </h2>
          <p className="text-base sm:text-xl text-primary-foreground/90 leading-relaxed mb-8 sm:mb-12 max-w-3xl mx-auto font-light">
            Uma boa metáfora pode transformar uma emoção confusa em uma imagem clara. Pode abrir uma conversa difícil. Pode ajudar o paciente, aluno ou participante a enxergar algo que antes parecia impossível de explicar. Com as 1.500 Metáforas Terapêuticas Ilustradas, você terá uma biblioteca pronta para apoiar esse processo com mais clareza, sensibilidade e prática.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-base sm:text-xl px-8 py-6 sm:px-12 sm:py-8 rounded-full w-full sm:w-auto shadow-xl hover:shadow-2xl transition-all"
            data-testid="button-final-cta"
          >
            Quero Acessar as 1.500 Metáforas Agora
          </Button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 md:py-12 text-center text-xs sm:text-sm text-muted-foreground border-t border-border bg-card">
        <p className="mb-1.5">1.500 Metáforas Terapêuticas Ilustradas</p>
        <p>© {new Date().getFullYear()} — Todos os direitos reservados.</p>
      </footer>

      {/* UPSELL POPUP */}
      {showUpsellPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowUpsellPopup(false); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="bg-background rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative"
          >
            {/* Gradient top bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl sm:rounded-t-3xl bg-gradient-to-r from-primary via-secondary to-accent" />

            {/* Close button */}
            <button
              onClick={() => setShowUpsellPopup(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 pt-8">
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-current" />
                ))}
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground leading-snug mb-3">
                Espere: por apenas R$17,90 a mais, você pode levar a versão Premium completa.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                Você escolheu o plano básico com acesso às 1.500 Metáforas Terapêuticas Ilustradas, mas antes de finalizar, pode desbloquear agora a versão Premium com todos os bônus por um valor especial.
              </p>

              {/* Comparison */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {/* Básico */}
                <div className="bg-muted/50 rounded-xl border border-border p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Plano Básico</p>
                  <p className="text-xl font-serif font-bold text-foreground mb-3">R$10</p>
                  <ul className="space-y-2">
                    {["1.500 metáforas ilustradas", "Acesso vitalício", "Material em PDF"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-foreground/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Premium */}
                <div className="bg-primary/5 rounded-xl border-2 border-primary p-4 relative">
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-secondary text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap shadow">
                    Melhor escolha
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Plano Premium</p>
                  <div className="mb-3">
                    <span className="text-xs line-through text-muted-foreground">R$49,90</span>
                    <p className="text-xl font-serif font-bold text-primary">R$27,90</p>
                  </div>
                  <ul className="space-y-2">
                    {["Tudo do plano básico", "Guia Rápido de Aplicação", "Roteiro de Perguntas Reflexivas", "Checklist da Metáfora Ideal"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-foreground/80 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Persuasive text */}
              <div className="bg-muted/40 rounded-xl border border-border p-4 mb-6 text-sm text-foreground/80 leading-relaxed space-y-2">
                <p>Com o plano básico, você recebe as metáforas.</p>
                <p>Com o plano Premium, você recebe também os recursos que ajudam a <strong>escolher, conduzir e aplicar melhor</strong> cada metáfora em sessões, atendimentos ou atividades emocionais.</p>
                <p className="font-medium text-foreground">Você não leva apenas o conteúdo — você leva um caminho mais simples para usar o material com mais confiança.</p>
              </div>

              {/* Price call */}
              <div className="text-center mb-5">
                <p className="text-xs text-muted-foreground mb-1">O plano Premium normalmente custa R$49,90, mas agora:</p>
                <p className="text-4xl font-serif font-bold text-primary">R$27,90</p>
                <p className="text-sm text-muted-foreground mt-1">Por apenas <strong className="text-foreground">R$17,90 a mais</strong> você transforma sua compra em uma versão completa.</p>
              </div>

              {/* CTA buttons */}
              <div className="space-y-3">
                <Button size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg text-sm sm:text-base px-4">
                  Sim, quero desbloquear o Premium por R$27,90
                </Button>
                <button
                  onClick={() => setShowUpsellPopup(false)}
                  className="w-full text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors py-2 underline underline-offset-2"
                >
                  Não, quero continuar apenas com o plano básico
                </button>
                <p className="text-center text-[10px] text-muted-foreground">
                  Oferta especial disponível apenas nesta etapa da compra.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
