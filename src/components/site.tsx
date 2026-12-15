"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Globe2, Layers3, Mail, Menu, Sparkles, Terminal, X, Zap } from "lucide-react";
import { useState } from "react";

const projects = [
  { number: "01", name: "Imóvel Já", type: "PLATAFORMA DIGITAL", description: "Uma experiência digital para conectar pessoas, imóveis e oportunidades.", tags: ["Next.js", "TypeScript", "Supabase"], status: "EM EVOLUÇÃO" },
  { number: "02", name: "iGreen Sales Platform", type: "PLATAFORMA COMERCIAL", description: "Uma plataforma de vendas e relacionamento com foco em organização e experiência.", tags: ["React", "CRM", "Integrações"], status: "PROJETO DE CLIENTE" },
  { number: "03", name: "Experimentos", type: "LABORATÓRIO CRIATIVO", description: "Ideias, protótipos e experiências que começam com uma pergunta.", tags: ["Web", "IA", "Creative coding"], status: "EM CONSTRUÇÃO" },
];

const thoughts = [
  { category: "TECNOLOGIA", title: "A tecnologia é ferramenta. A criatividade é direção.", date: "NOTA 001" },
  { category: "PROCESSO", title: "Construir, testar, quebrar, aprender e construir melhor.", date: "NOTA 002" },
  { category: "IDEIAS", title: "Toda grande experiência começa com curiosidade.", date: "NOTA 003" },
];

export function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="noise overflow-hidden">
      <div className="site-grid pointer-events-none fixed inset-0 z-0" />
      <div className="pointer-events-none fixed -left-48 top-20 z-0 h-[520px] w-[520px] rounded-full purple-orb blur-3xl" />
      <div className="pointer-events-none fixed -right-52 top-[40%] z-0 h-[560px] w-[560px] rounded-full cyan-orb blur-3xl" />

      <header className="fixed top-0 z-40 w-full border-b border-white/[.07] bg-[#070710]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#home" onClick={closeMenu} className="group flex items-center gap-2 font-mono text-lg font-black tracking-[.12em]">
            <span className="text-[#a98aff]">W</span>ANYBALL<span className="text-[#47e8ef]">.</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {[["Sobre","about"],["Projetos","projects"],["Ideias","thoughts"],["Lab","lab"],["Contato","contact"]].map(([label,id]) => (
              <a key={id} href={`#${id}`} className="text-xs text-white/55 transition hover:text-white">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded-full border border-[#9b6dff]/40 px-4 py-2 text-xs text-[#c8b5ff] transition hover:bg-[#9b6dff]/10 md:block">Vamos conversar <ArrowUpRight className="ml-1 inline" size={13}/></a>
          <button aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 md:hidden">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-[#0b0b17] px-6 py-5 md:hidden">{[["Sobre","about"],["Projetos","projects"],["Ideias","thoughts"],["Lab","lab"],["Contato","contact"]].map(([label,id]) => <a onClick={closeMenu} key={id} href={`#${id}`} className="block border-b border-white/[.06] py-3 text-sm text-white/75">{label}</a>)}</nav>}
      </header>

      <section id="home" className="relative flex min-h-[790px] scroll-mt-20 items-center px-5 pb-24 pt-36 md:min-h-[900px] md:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#9b6dff]/25 bg-[#9b6dff]/[.07] px-4 py-2 font-mono text-[10px] tracking-[.16em] text-[#c9b7ff]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#47e8ef]"/> DIGITAL UNIVERSE <span className="text-white/25">/</span> ONLINE</div>
            <p className="mb-4 font-mono text-xs tracking-[.22em] text-white/45">OLÁ, EU SOU RENAN SOARES.</p>
            <h1 className="max-w-4xl text-[clamp(4rem,10vw,8.8rem)] font-black leading-[.82] tracking-[-.085em]">WANY<span className="text-gradient">BALL</span><span className="text-[#47e8ef]">.</span></h1>
            <p className="mt-9 max-w-xl text-lg leading-8 text-white/60 md:text-xl">Construindo ideias. Explorando tecnologia. <span className="text-white">Criando possibilidades.</span></p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-white/40">Um espaço pessoal sobre desenvolvimento, criatividade, experimentos e tudo aquilo que vale a pena descobrir.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="group rounded-full bg-[#a487ff] px-6 py-3.5 text-sm font-semibold text-[#090711] transition hover:bg-[#c0adff]">Explorar projetos <ArrowRight className="ml-2 inline transition group-hover:translate-x-1" size={16}/></a>
              <a href="#about" className="rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75 transition hover:border-white/35 hover:text-white">Conhecer minha história</a>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}} className="relative mx-auto aspect-square w-full max-w-[470px]">
            <div className="absolute inset-[7%] rounded-full border border-[#9b6dff]/20"/>
            <div className="absolute inset-[17%] rounded-full border border-dashed border-[#47e8ef]/20"/>
            <div className="absolute inset-[27%] rounded-full border border-white/10"/>
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(128,80,255,.2),rgba(7,7,16,0)_65%)] blur-xl"/>
            <motion.div animate={{rotate:360}} transition={{duration:45,repeat:Infinity,ease:"linear"}} className="absolute inset-0"><span className="absolute left-1/2 top-[6%] h-3 w-3 -translate-x-1/2 rounded-full bg-[#47e8ef] shadow-[0_0_22px_#47e8ef]"/><span className="absolute bottom-[18%] right-[10%] h-2 w-2 rounded-full bg-[#a487ff] shadow-[0_0_18px_#a487ff]"/></motion.div>
            <motion.div animate={{rotate:-360}} transition={{duration:65,repeat:Infinity,ease:"linear"}} className="absolute inset-[17%]"><span className="absolute left-[7%] top-1/2 h-2 w-2 rounded-full bg-[#ff3cac] shadow-[0_0_18px_#ff3cac]"/></motion.div>
            <div className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full border border-white/10 bg-[#0d0c1c]/85 shadow-[0_0_90px_rgba(139,92,246,.2)] backdrop-blur-xl"><span className="font-mono text-[10px] tracking-[.3em] text-[#47e8ef]">EST. IN CURIOSITY</span><span className="mt-2 text-6xl font-black tracking-[-.08em] text-gradient">W.</span><span className="mt-1 font-mono text-[9px] tracking-[.2em] text-white/40">CREATE / EXPLORE</span></div>
            <div className="absolute left-0 top-[24%] rounded-xl border border-white/10 bg-[#0d0c1c]/80 px-3 py-2 font-mono text-[10px] text-white/55 backdrop-blur"><Code2 className="mr-2 inline text-[#a487ff]" size={13}/> BUILD IDEAS</div>
            <div className="absolute bottom-[20%] right-0 rounded-xl border border-white/10 bg-[#0d0c1c]/80 px-3 py-2 font-mono text-[10px] text-white/55 backdrop-blur"><Zap className="mr-2 inline text-[#47e8ef]" size={13}/> THINK DIFFERENT</div>
          </motion.div>
        </div>
        <a href="#about" aria-label="Rolar para conhecer" className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/35 transition hover:text-white"><ArrowDown className="animate-bounce" size={19}/></a>
      </section>

      <section id="about" className="relative scroll-mt-24 px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="section-label">01 / Sobre</p><h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Curiosidade em <span className="text-gradient">movimento.</span></h2></div>
          <div className="max-w-3xl"><p className="text-xl leading-9 text-white/75 md:text-2xl">Sou Renan. Gosto de entender como as coisas funcionam, transformar ideias em projetos e explorar o que a tecnologia torna possível.</p><p className="mt-6 leading-8 text-white/45">Entre desenvolvimento de software, inteligência artificial, hardware, segurança e criatividade, estou sempre aprendendo e experimentando. Este espaço reúne um pouco dessa jornada — projetos reais, ideias em construção e descobertas pelo caminho.</p>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">{[["01","Desenvolvimento"],["02","Tecnologia"],["03","Criatividade"],["04","Aprendizado"]].map(([n,t])=><div key={n} className="card-border rounded-xl p-4"><span className="font-mono text-xs text-[#47e8ef]">{n}</span><p className="mt-3 text-xs text-white/65">{t}</p></div>)}</div>
          </div>
        </div>
      </section>

      <section id="projects" className="relative scroll-mt-24 border-y border-white/[.06] bg-white/[.015] px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="section-label">02 / Projetos</p><h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Feito de ideias. <span className="text-gradient">Feito para evoluir.</span></h2></div><p className="max-w-sm text-sm leading-7 text-white/40">Projetos, plataformas e experimentos que transformam curiosidade em algo concreto.</p></div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">{projects.map(p=><article key={p.number} className="card-border group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#9b6dff]/40 hover:bg-[#9b6dff]/[.04]"><div className="flex items-center justify-between"><span className="font-mono text-xs text-[#47e8ef]">{p.number} / 03</span><ArrowUpRight className="text-white/25 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#47e8ef]" size={18}/></div><p className="mt-12 font-mono text-[9px] tracking-[.2em] text-[#aa8bff]">{p.type}</p><h3 className="mt-3 text-2xl font-semibold">{p.name}</h3><p className="mt-4 min-h-20 text-sm leading-7 text-white/45">{p.description}</p><div className="mt-6 flex flex-wrap gap-2">{p.tags.map(tag=><span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9px] text-white/45">{tag}</span>)}</div><div className="mt-7 border-t border-white/[.07] pt-4 font-mono text-[9px] tracking-[.12em] text-white/35">{p.status}</div></article>)}</div>
        </div>
      </section>

      <section id="thoughts" className="relative scroll-mt-24 px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl"><p className="section-label">03 / Ideias & pensamentos</p><div className="mt-5 grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><h2 className="text-4xl font-bold tracking-tight md:text-5xl">Nem tudo começa com uma resposta. <span className="text-gradient">Às vezes começa com uma pergunta.</span></h2><div className="space-y-0">{thoughts.map(t=><article key={t.date} className="border-b border-white/10 py-6 first:pt-0"><div className="flex items-center justify-between font-mono text-[9px] tracking-[.16em] text-[#47e8ef]"><span>{t.category}</span><span className="text-white/30">{t.date}</span></div><h3 className="mt-3 text-lg leading-7 text-white/80 md:text-xl">{t.title}</h3></article>)}</div></div><p className="mt-8 text-xs text-white/30">Anotações conceituais — artigos autorais serão publicados aqui.</p></div>
      </section>

      <section id="lab" className="relative scroll-mt-24 px-5 pb-28 md:px-8 md:pb-36">
        <div className="mx-auto max-w-7xl"><div className="card-border glow relative overflow-hidden rounded-3xl p-8 md:p-14"><div className="absolute -right-20 -top-28 h-80 w-80 rounded-full purple-orb blur-2xl"/><div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]"><div><p className="section-label">04 / Wanyball Lab</p><h2 className="mt-5 text-4xl font-bold md:text-5xl">Um lugar para <span className="text-gradient">experimentar.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/45">Protótipos, ferramentas, experiências interativas e projetos que ainda estão descobrindo o que podem se tornar.</p><div className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[.14em] text-[#47e8ef]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#47e8ef]"/> LABORATÓRIO EM CONSTRUÇÃO</div></div><div className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-[#9b6dff]/30 bg-[#9b6dff]/[.07] md:mx-0"><Terminal size={48} strokeWidth={1} className="text-[#b59aff]"/><Sparkles className="absolute -right-3 -top-3 text-[#47e8ef]" size={22}/></div></div></div></div>
      </section>

      <section id="contact" className="relative scroll-mt-24 border-t border-white/[.07] px-5 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl text-center"><p className="section-label">05 / Contato</p><h2 className="mx-auto mt-6 max-w-4xl text-5xl font-bold tracking-[-.05em] md:text-7xl">Toda conexão começa com um <span className="text-gradient">olá.</span></h2><p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/45">Ideias, projetos, tecnologia ou simplesmente uma boa conversa. As portas estão abertas.</p><div className="mt-10 flex flex-wrap justify-center gap-3"><a href="https://github.com/RenanSoaresTrindade" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 text-sm text-white/75 transition hover:border-[#9b6dff]/50 hover:text-white"><Github className="mr-2 inline" size={16}/> GitHub <ArrowUpRight className="ml-1 inline" size={13}/></a><a href="mailto:contato@example.com" className="rounded-full bg-[#a487ff] px-6 py-3 text-sm font-semibold text-[#090711] transition hover:bg-[#c0adff]"><Mail className="mr-2 inline" size={16}/> E-mail <ArrowUpRight className="ml-1 inline" size={13}/></a></div><p className="mt-5 text-[10px] text-white/25">E-mail provisório — configurar antes da publicação.</p></div>
      </section>

      <footer className="border-t border-white/[.07] px-5 py-7 md:px-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left"><a href="#home" className="font-mono text-sm font-black tracking-[.16em]">WANYBALL<span className="text-[#47e8ef]">.</span></a><p className="text-[10px] text-white/30">BUILDING IDEAS. EXPLORING TECHNOLOGY. CREATING POSSIBILITIES.</p><p className="text-[10px] text-white/30">© {new Date().getFullYear()} WANYBALL</p></div></footer>
    </main>
  );
}