"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  ChevronRight,
  Database,
  Globe2,
  LineChart,
  Menu,
  MessageCircle,
  MousePointer2,
  Network,
  Send,
  Sparkles,
  Target,
  X,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { defaultWhatsAppHref, siteConfig, whatsappCta } from "@/lib/site";

const navItems = [
  ["Inicio", "#inicio"],
  ["Problema", "#problema"],
  ["Servicios", "#servicios"],
  ["Metodo", "#metodo"],
  ["Soluciones", "#soluciones"],
  ["Contacto", "#contacto"]
] as const;

const problems = [
  "Vendes poco online.",
  "Dependes demasiado de Instagram.",
  "No tenes una web profesional.",
  "Gastas en publicidad pero no medis resultados.",
  "Tenes WhatsApp desordenado.",
  "Perdes clientes por responder tarde.",
  "No tenes CRM ni seguimiento.",
  "Tu presencia digital no transmite el valor real de tu negocio."
];

const flow = [
  ["Atraccion", "Campanas, contenido y presencia digital."],
  ["Conversion", "Landings, sitios web y llamados a la accion."],
  ["Automatizacion", "Formularios, WhatsApp, CRM e IA."],
  ["Medicion", "Datos claros sobre consultas, clics, leads y ventas."],
  ["Optimizacion", "Mejoras continuas para vender mejor."]
];

type Service = [string, string, LucideIcon];

const services: Service[] = [
  ["Desarrollo web", "Landings, sitios institucionales, tiendas online y sistemas personalizados disenados para convertir visitas en consultas.", Globe2],
  ["Marketing digital", "Campanas, estrategia, contenido comercial y optimizacion para atraer mejores oportunidades.", Target],
  ["Automatizaciones", "Flujos para ordenar consultas, conectar formularios, responder mas rapido y reducir tareas repetitivas.", Zap],
  ["Inteligencia artificial", "Bots, asistentes, clasificacion de leads, respuestas automaticas y sistemas internos potenciados con IA.", Bot],
  ["CRM y medicion", "Bases de datos, seguimiento de clientes, reportes, dashboards y metricas para tomar mejores decisiones.", BarChart3],
  ["Sistemas a medida", "Paneles, modulos internos, integraciones y herramientas digitales segun las necesidades del negocio.", Network]
];

const process = [
  ["01", "Diagnostico", "Entendemos el negocio, sus canales, problemas, objetivos y oportunidades."],
  ["02", "Estrategia", "Definimos que necesita: web, campanas, automatizacion, CRM, IA o una combinacion."],
  ["03", "Implementacion", "Disenamos y desarrollamos los activos digitales necesarios."],
  ["04", "Medicion", "Instalamos metricas para saber que funciona y que no."],
  ["05", "Optimizacion", "Mejoramos el sistema mes a mes para aumentar consultas, orden y resultados."]
];

const packages = [
  ["Presencia Inicial", "Para negocios que necesitan una landing o sitio simple para empezar a captar consultas.", ["Landing o web inicial", "Diseno responsive", "Copy orientado a conversion", "WhatsApp integrado", "Formulario", "Publicacion online", "Medicion basica"]],
  ["Web Estrategica", "Para negocios que necesitan una presencia mas profesional y completa.", ["Sitio institucional", "Arquitectura de informacion", "Secciones comerciales", "Integracion con WhatsApp", "Analitica", "Optimizacion basica", "Base escalable"]],
  ["Sistema de Crecimiento", "Para negocios que quieren vender mejor y ordenar procesos.", ["Web o landing", "Campanas", "Automatizacion de consultas", "CRM simple", "Reportes", "Optimizacion mensual", "Posibilidad de integrar IA"]]
];

const metrics = [
  ["Consultas generadas", "+38%"],
  ["Costo por consulta", "-22%"],
  ["Clics en WhatsApp", "412"],
  ["Formularios enviados", "86"],
  ["Tasa de conversion", "7.4%"],
  ["Leads calificados", "64"],
  ["Ventas atribuidas", "En setup"],
  ["Tiempo de respuesta", "< 5 min"],
  ["Tareas automatizadas", "14"],
  ["Mejoras mensuales", "Roadmap"]
];

const cases = [
  ["Caso 01", "Comercio local", "Consultas dispersas y baja medicion.", "Landing + WhatsApp + dashboard.", "Costo por consulta."],
  ["Caso 02", "Profesional independiente", "Marca digital poco clara.", "Sitio comercial + agenda + seguimiento.", "Tasa de conversion."],
  ["Caso 03", "E-commerce", "Trafico sin lectura comercial.", "Analitica + campanas + optimizacion.", "Ventas atribuidas."],
  ["Caso 04", "Servicio turistico", "Respuesta lenta y oportunidades perdidas.", "Automatizacion + CRM simple.", "Tiempo de respuesta."]
];

const questions = [
  "Cual sera el WhatsApp de contacto?",
  "Cual sera el Instagram de Reac Studio?",
  "Que email comercial se va a usar?",
  "Van a usar precios publicos o solo solicitar propuesta?",
  "Que logo y tipografia prefieren?",
  "Quieren incluir fundadores o dejarlo como marca estudio?"
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export function ReacLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1, prefersReducedMotion ? 1 : 1.16]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, prefersReducedMotion ? 1 : 0.24]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <main id="main-content" className="min-h-screen overflow-hidden bg-[#050505] text-[#F4F1E8]">
      <motion.div
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-[#00E5FF] shadow-[0_0_24px_rgba(0,229,255,0.55)]"
        style={{ scaleX: progressScale }}
      />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 md:px-8 md:py-28">
        <GridBackground />
        <motion.div className="absolute inset-0" style={{ scale: heroScale, opacity: heroOpacity }}>
          <FloatingNodes />
        </motion.div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.78fr)]">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="min-w-0 max-w-3xl">
            <motion.div variants={fadeUp} className="mb-5 inline-flex items-center gap-2 border border-[#00E5FF]/25 bg-[#0B0F14]/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#5EEBFF] backdrop-blur">
              <Sparkles size={15} />
              Reac Studio / Sistema digital
            </motion.div>
            <motion.h1 variants={fadeUp} className="max-w-[15ch] font-heading text-[clamp(2.2rem,5.5vw,4.8rem)] font-bold leading-[1.03] text-[#F4F1E8]">
              Marketing, tecnologia y automatizacion para negocios que quieren crecer.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-7 max-w-full text-lg leading-8 text-[#AAB2BD] md:max-w-2xl md:text-xl">
              En Reac Studio creamos sistemas digitales que combinan web, campanas, inteligencia artificial y datos para que tu negocio consiga mas consultas, responda mejor y venda mas.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href="#contacto">Agendar diagnostico</PrimaryLink>
              <SecondaryLink href="#servicios">Ver servicios</SecondaryLink>
            </motion.div>
          </motion.div>
          <DashboardMockup />
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#AAB2BD] md:flex">
          <MousePointer2 size={15} className="text-[#00E5FF]" />
          Scroll para entrar al sistema
        </motion.div>
      </section>

      <ProblemSection />
      <SolutionFlow />
      <ServicesSection />
      <DifferenceSection />
      <ProcessSection />
      <PackagesSection />
      <MetricsSection />
      <CasesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

function Navbar({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (value: boolean) => void }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-[60] border-b border-white/10 bg-[#050505]/72 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
          <span className="grid h-10 w-10 place-items-center border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-sm font-bold text-[#00E5FF] shadow-[0_0_24px_rgba(0,229,255,0.16)]">R</span>
          <span className="font-heading text-lg font-bold tracking-wide text-[#F4F1E8]">Reac Studio</span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-[#AAB2BD] transition hover:text-[#F4F1E8]">
              {label}
            </a>
          ))}
        </div>
        <a href="#contacto" className="hidden border border-[#00E5FF]/50 bg-[#00E5FF] px-5 py-3 text-sm font-semibold text-[#050505] shadow-[0_0_28px_rgba(0,229,255,0.22)] transition hover:bg-[#5EEBFF] lg:inline-flex">
          Agendar diagnostico
        </a>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-white/15 text-[#F4F1E8] lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {menuOpen ? (
        <div className="border-t border-white/10 bg-[#050505]/95 px-5 py-5 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-3">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="border border-white/10 px-4 py-3 text-[#AAB2BD]" onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className="mx-auto mb-12 max-w-3xl text-center">
      <motion.p variants={fadeUp} className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#00E5FF]">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="font-heading text-3xl font-bold leading-tight text-[#F4F1E8] md:text-5xl">
        {title}
      </motion.h2>
      {text ? <motion.p variants={fadeUp} className="mt-5 text-lg leading-8 text-[#AAB2BD]">{text}</motion.p> : null}
    </motion.div>
  );
}

function ProblemSection() {
  return (
    <Scene id="problema">
      <SectionTitle
        eyebrow="Problema"
        title="Tu negocio no necesita solo publicar mas. Necesita un sistema."
        text="Muchos negocios tienen redes, WhatsApp, campanas o una web, pero nada esta realmente conectado. Pierden consultas, no miden resultados, responden tarde y no saben que parte funciona."
      />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem) => (
          <motion.div key={problem} variants={fadeUp}>
            <GlowCard className="min-h-32">
              <span className="mb-5 block h-px w-12 bg-[#00E5FF]" />
              <p className="text-lg font-semibold text-[#F4F1E8]">{problem}</p>
            </GlowCard>
          </motion.div>
        ))}
      </motion.div>
    </Scene>
  );
}

function SolutionFlow() {
  return (
    <Scene id="solucion" className="min-h-screen">
      <SectionTitle
        eyebrow="Solucion"
        title="Disenamos una estructura digital para vender mejor."
        text="Conectamos estrategia, diseno, desarrollo web, campanas, automatizacion e inteligencia artificial para que tu negocio funcione con mas claridad, mas velocidad y mejores datos."
      />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-5">
        {flow.map(([title, text], index) => (
          <motion.div key={title} variants={fadeUp} className="relative">
            <GlowCard className="h-full">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-sm font-bold text-[#00E5FF]">0{index + 1}</span>
                {index < flow.length - 1 ? <ChevronRight className="hidden text-[#00E5FF] lg:block" size={20} /> : null}
              </div>
              <h3 className="font-heading text-xl font-bold text-[#F4F1E8]">{title}</h3>
              <p className="mt-3 leading-7 text-[#AAB2BD]">{text}</p>
            </GlowCard>
          </motion.div>
        ))}
      </motion.div>
    </Scene>
  );
}

function ServicesSection() {
  return (
    <Scene id="servicios">
      <SectionTitle eyebrow="Servicios" title="Servicios pensados para negocios reales." />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map(([title, text, Icon]) => (
          <motion.div key={title as string} variants={fadeUp}>
            <GlowCard className="group h-full">
              <Icon className="mb-8 text-[#00E5FF] transition group-hover:scale-110" size={32} />
              <h3 className="font-heading text-2xl font-bold text-[#F4F1E8]">{title}</h3>
              <p className="mt-4 leading-7 text-[#AAB2BD]">{text}</p>
            </GlowCard>
          </motion.div>
        ))}
      </motion.div>
    </Scene>
  );
}

function DifferenceSection() {
  return (
    <Scene>
      <SectionTitle
        eyebrow="Diferencial"
        title="No vendemos piezas sueltas. Construimos sistemas."
        text="Una web sin estrategia no alcanza. Una campana sin medicion se vuelve improvisacion. Una automatizacion sin proceso solo acelera el desorden."
      />
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <CompareCard title="Agencia tradicional" muted items={["Posteos aislados.", "Web sin conversion.", "Campanas sin seguimiento.", "Metricas poco claras.", "Procesos manuales."]} />
        <CompareCard title="Reac Studio" items={["Estrategia comercial.", "Web pensada para vender.", "Automatizacion de consultas.", "Datos claros.", "Optimizacion mensual.", "Sistema escalable."]} />
      </div>
    </Scene>
  );
}

function ProcessSection() {
  return (
    <Scene id="metodo">
      <SectionTitle eyebrow="Metodo" title="Un proceso claro para pasar del desorden digital a un sistema medible." />
      <div className="mx-auto max-w-5xl">
        {process.map(([number, title, text]) => (
          <motion.div key={number} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.55 }} className="grid gap-5 border-l border-[#00E5FF]/25 pb-10 pl-6 md:grid-cols-[150px_1fr]">
            <span className="-ml-[37px] grid h-14 w-14 place-items-center border border-[#00E5FF]/45 bg-[#071318] font-heading text-lg font-bold text-[#00E5FF] shadow-[0_0_28px_rgba(0,229,255,0.18)]">{number}</span>
            <div>
              <h3 className="font-heading text-2xl font-bold text-[#F4F1E8]">{title}</h3>
              <p className="mt-2 max-w-2xl leading-7 text-[#AAB2BD]">{text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Scene>
  );
}

function PackagesSection() {
  return (
    <Scene id="soluciones">
      <SectionTitle eyebrow="Soluciones" title="Paquetes comerciales sin precios fijos todavia." />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3">
        {packages.map(([title, text, list]) => (
          <motion.div key={title as string} variants={fadeUp}>
            <GlowCard className="flex h-full flex-col">
              <h3 className="font-heading text-2xl font-bold text-[#F4F1E8]">{title}</h3>
              <p className="mt-4 leading-7 text-[#AAB2BD]">{text}</p>
              <ul className="mt-6 grid gap-3">
                {(list as string[]).map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-[#D6D2C7]">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#00E5FF]" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href={whatsappCta("service", title as string)} className="mt-8 inline-flex items-center justify-center gap-2 border border-[#00E5FF]/45 px-4 py-3 font-semibold text-[#5EEBFF] transition hover:bg-[#00E5FF] hover:text-[#050505]">
                Solicitar propuesta <ArrowRight size={16} />
              </a>
            </GlowCard>
          </motion.div>
        ))}
      </motion.div>
    </Scene>
  );
}

function MetricsSection() {
  return (
    <Scene>
      <SectionTitle
        eyebrow="Metricas"
        title="Lo que no se mide, se improvisa."
        text="Reac Studio trabaja con metricas claras para que cada cliente entienda que esta pasando con su inversion digital."
      />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map(([label, value]) => (
          <motion.div key={label} variants={fadeUp} className="border border-white/10 bg-[#0B0F14]/80 p-5">
            <p className="text-2xl font-bold text-[#00E5FF]">{value}</p>
            <p className="mt-2 text-sm text-[#AAB2BD]">{label}</p>
          </motion.div>
        ))}
      </motion.div>
    </Scene>
  );
}

function CasesSection() {
  return (
    <Scene>
      <SectionTitle eyebrow="Casos" title="Resultados que vamos a medir." />
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cases.map(([id, type, problem, solution, metric]) => (
          <GlowCard key={id} className="h-full">
            <span className="mb-5 inline-flex border border-[#00E5FF]/35 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#5EEBFF]">Proximamente</span>
            <p className="text-sm text-[#AAB2BD]">{id}: {type}</p>
            <h3 className="mt-4 font-heading text-xl font-bold text-[#F4F1E8]">Estructura de caso</h3>
            <p className="mt-4 text-sm leading-6 text-[#AAB2BD]">Problema: {problem}</p>
            <p className="mt-3 text-sm leading-6 text-[#AAB2BD]">Solucion: {solution}</p>
            <p className="mt-3 text-sm font-semibold text-[#00E5FF]">Metrica: {metric}</p>
          </GlowCard>
        ))}
      </div>
    </Scene>
  );
}

function ContactSection() {
  return (
    <Scene id="contacto" className="pb-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle
            eyebrow="Contacto"
            title="Construyamos el sistema digital que tu negocio necesita."
            text="Si tu negocio necesita mas consultas, mejor presencia digital, automatizacion o una forma clara de medir resultados, Reac Studio puede ayudarte a ordenar y potenciar tu crecimiento."
          />
          <div className="grid gap-3 text-[#AAB2BD]">
            <p>Instagram: {siteConfig.social.instagram}</p>
            <p>Email: {siteConfig.email}</p>
            <p>WhatsApp: placeholder a reemplazar</p>
            <p>Ubicacion: {siteConfig.location}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href={defaultWhatsAppHref}>Agendar diagnostico</PrimaryLink>
            <SecondaryLink href={defaultWhatsAppHref}>Escribir por WhatsApp</SecondaryLink>
          </div>
        </div>
        <GlowCard>
          <form className="grid gap-4">
            {["Nombre", "Negocio", "Rubro", "Email o WhatsApp"].map((label) => (
              <label key={label} className="grid gap-2 text-sm font-semibold text-[#D6D2C7]">
                {label}
                <input className="border border-white/10 bg-[#050505] px-4 py-3 text-[#F4F1E8] outline-none transition focus:border-[#00E5FF]" placeholder={label} />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-semibold text-[#D6D2C7]">
              Que necesita mejorar
              <textarea className="min-h-32 border border-white/10 bg-[#050505] px-4 py-3 text-[#F4F1E8] outline-none transition focus:border-[#00E5FF]" placeholder="Contanos brevemente el punto a ordenar." />
            </label>
            <button type="button" className="inline-flex items-center justify-center gap-2 bg-[#00E5FF] px-5 py-4 font-bold text-[#050505] transition hover:bg-[#5EEBFF]">
              Enviar consulta <Send size={17} />
            </button>
          </form>
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#00E5FF]">Preguntas para personalizar despues</p>
            <ul className="grid gap-2 text-sm text-[#AAB2BD]">
              {questions.map((question) => <li key={question}>- {question}</li>)}
            </ul>
          </div>
        </GlowCard>
      </div>
    </Scene>
  );
}

function DashboardMockup() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.75 }} className="relative mx-auto w-full max-w-full min-w-0 md:max-w-xl">
      <div className="absolute -inset-8 bg-[#00E5FF]/20 blur-[90px]" />
      <div className="relative border border-[#00E5FF]/25 bg-[#0B0F14]/80 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.6)] backdrop-blur">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#00E5FF]">Growth system</p>
            <p className="mt-1 font-heading text-xl font-bold text-[#F4F1E8]">Pipeline conectado</p>
          </div>
          <LineChart className="text-[#00E5FF]" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["Web", "Campanas", "WhatsApp", "CRM", "IA", "Metricas"].map((item, index) => (
            <div key={item} className="border border-white/10 bg-[#050505]/80 p-4">
              <div className="mb-4 h-1.5 bg-[#1A1F26]">
                <motion.div initial={{ width: 0 }} animate={{ width: `${58 + index * 6}%` }} transition={{ delay: 0.7 + index * 0.08, duration: 0.7 }} className="h-full bg-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.55)]" />
              </div>
              <p className="text-sm font-semibold text-[#F4F1E8]">{item}</p>
              <p className="mt-1 text-xs text-[#AAB2BD]">Modulo activo</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function CompareCard({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: muted ? 0.62 : 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6 }}>
      <GlowCard className={muted ? "grayscale" : "shadow-[0_0_60px_rgba(0,229,255,0.1)]"}>
        <h3 className="font-heading text-2xl font-bold text-[#F4F1E8]">{title}</h3>
        <ul className="mt-6 grid gap-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-[#AAB2BD]">
              <Check size={17} className={muted ? "mt-1 shrink-0 text-[#AAB2BD]" : "mt-1 shrink-0 text-[#00E5FF]"} />
              {item}
            </li>
          ))}
        </ul>
      </GlowCard>
    </motion.div>
  );
}

function Scene({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={`relative px-5 py-24 md:px-8 md:py-32 ${className}`}>
      <GridBackground subtle />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden border border-white/10 bg-[#0B0F14]/78 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#00E5FF]/45 hover:shadow-[0_18px_70px_rgba(0,229,255,0.12)] ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(0,229,255,0.12),transparent_32%)] opacity-80" />
      <div className="relative">{children}</div>
    </div>
  );
}

function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center justify-center gap-2 bg-[#00E5FF] px-6 py-4 font-bold text-[#050505] shadow-[0_0_32px_rgba(0,229,255,0.25)] transition hover:bg-[#5EEBFF]">
      {children} <ArrowRight size={18} />
    </a>
  );
}

function SecondaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center justify-center gap-2 border border-white/15 bg-white/5 px-6 py-4 font-semibold text-[#F4F1E8] transition hover:border-[#00E5FF]/50 hover:text-[#5EEBFF]">
      {children}
    </a>
  );
}

function GridBackground({ subtle = false }: { subtle?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute inset-0 bg-[linear-gradient(rgba(244,241,232,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(244,241,232,0.05)_1px,transparent_1px)] bg-[size:54px_54px] ${subtle ? "opacity-25" : "opacity-45"}`} />
      <div className="absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[#00E5FF]/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[26rem] w-[26rem] rounded-full bg-[#5EEBFF]/8 blur-[110px]" />
    </div>
  );
}

function FloatingNodes() {
  return (
    <div className="absolute inset-0">
      {[12, 28, 44, 61, 76, 88].map((left, index) => (
        <motion.span
          key={left}
          className="absolute h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.75)]"
          style={{ left: `${left}%`, top: `${18 + (index % 3) * 24}%` }}
          animate={{ y: [0, -18, 0], opacity: [0.24, 0.9, 0.24] }}
          transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-[#AAB2BD] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-xl font-bold text-[#F4F1E8]">Reac Studio</p>
          <p className="mt-2">Marketing, web, automatizacion e IA para negocios que quieren vender mejor.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#servicios">Servicios</a>
          <a href="#metodo">Metodo</a>
          <a href="#contacto">Contacto</a>
          <a href={siteConfig.social.instagram}>Instagram</a>
          <a href={defaultWhatsAppHref}>WhatsApp</a>
        </div>
        <p>© 2026 Reac Studio. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
