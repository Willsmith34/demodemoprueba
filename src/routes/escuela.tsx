import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Brain,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  KeyRound,
  Layers,
  MessageSquareQuote,
  MessagesSquare,
  Plus,
  Sparkles,
  Sprout,
  TreeDeciduous,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { Cultiva } from "@/components/Cultiva";
import { Reveal } from "@/components/Reveal";
import { StudentLogin } from "@/components/StudentLogin";
import {
  CallToAction,
  CardGrid,
  type CardItem,
  Section,
  buttonPrimary,
  mailto,
} from "@/components/sections";

export const Route = createFileRoute("/escuela")({
  head: () => ({
    meta: [
      { title: "Escuela de Coaching Positivo | Soy Andy Lema" },
      {
        name: "description",
        content:
          "Certificación en Coaching Positivo, Programa Líder Coach Positivo, Level Up para coaches y cursos de formación de la Escuela de Andy Lema.",
      },
      { property: "og:title", content: "Escuela de Coaching Positivo" },
      {
        property: "og:description",
        content: "Formación con enfoque educativo y académico, basada en el Método CULTIVA.",
      },
    ],
  }),
  component: Escuela,
});

const disciplines = [
  {
    title: "Psicología",
    text: "Comprensión de pensamientos, emociones y comportamientos, con fundamentos de la terapia cognitivo-conductual",
    icon: Brain,
    color: "#9cc5bd",
  },
  {
    title: "Psicología Positiva",
    text: "Fortalezas, Sentido de vida, emociones positivas, estado de Flow",
    icon: HeartHandshake,
    color: "#e6b45c",
  },
  {
    title: "Neurociencias",
    text: "Entender cómo funciona nuestro cerebro para aprovechar su potencial",
    icon: Sparkles,
    color: "#8ea6bb",
  },
  {
    title: "Coaching Ontológico",
    text: "lenguaje, observador, emociones, toma de conciencia y acción",
    icon: MessagesSquare,
    color: "#e0805f",
  },
  {
    title: "Herramientas prácticas",
    text: "ejercicios, planificación y seguimiento para transformar aprendizajes en acciones concretas.",
    icon: Wrench,
    color: "#9db596",
  },
];

const formationSteps = [
  {
    title: "Comprender",
    text: "los fundamentos del Coaching Positivo y las disciplinas que lo integran.",
    icon: BookOpenCheck,
  },
  {
    title: "Aplicar",
    text: "el Método CULTIVA y sus herramientas en procesos de desarrollo humano.",
    icon: Sprout,
  },
  {
    title: "Desarrollar",
    text: "habilidades de escucha, comunicación, preguntas poderosas y acompañamiento.",
    icon: KeyRound,
  },
  {
    title: "Practicar",
    text: "llevar los conocimientos a situaciones reales y entrenar tu manera de acompañar.",
    icon: UserCheck,
  },
  {
    title: "Integrar",
    text: "una mirada más consciente, positiva y responsable del desarrollo de las personas.",
    icon: TreeDeciduous,
  },
];

const editions = [
  {
    title: "3era Cohorte Certificación Internacional en Coaching Positivo",
    date: "Marzo 2027",
  },
  { title: "3era Cohorte Líder Coach Positivo", date: "Febrero 2027" },
];

const testimonials = [
  {
    quote:
      "Quiero compartir con vos que hoy pude SER VALIENTE!! y ser muy consciente de MI valor. Todo esto ha sido posible gracias a haber realizado la Certificación de Coaching +, a tu ayuda como coach y todo su acompañamiento. Estoy mas que agradecida con vos por todo lo que me han enseñado y también conmigo por atreverme!!",
    author: "Adriana",
  },
];

const programs: CardItem[] = [
  {
    title: "Programa Líder Coach Positivo",
    text: "Para quienes quieren incorporar el coaching positivo a su forma de liderar.",
    icon: Users,
  },
  {
    title: "Level Up para coaches",
    text: "Para coaches que quieren seguir desarrollando su práctica profesional.",
    icon: TrendingUp,
  },
  {
    title: "Cursos y formaciones",
    text: "Propuestas de desarrollo personal y profesional sobre temas específicos. No otorgan certificación.",
    icon: Layers,
  },
];

const certification = [
  { icon: BookOpenCheck, label: "Fundamentos" },
  { icon: Layers, label: "Método CULTIVA" },
  { icon: Users, label: "Práctica supervisada" },
];

const faqs = [
  {
    question: "¿Todos los cursos otorgan una certificación?",
    answer:
      "No. En la Escuela separamos las formaciones certificadas de los cursos de desarrollo personal, y cada programa indica claramente lo que ofrece.",
  },
  {
    question: "¿Cómo recibo información sobre una formación?",
    answer:
      "Escríbenos indicando el programa que te interesa y te enviaremos la información disponible.",
  },
];

function KnowMore() {
  return (
    <div className="mt-10">
      <Link to="/contacto" className={buttonPrimary}>
        Quiero saber más <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

function Escuela() {
  return (
    <main className="brand-ecp bg-background text-foreground">
      {/* Hero, navy like the ECP logo */}
      <section className="ecp-dark relative overflow-hidden">
        <Plus
          aria-hidden="true"
          className="absolute right-[6%] top-10 h-16 w-16 rotate-12 text-ecp-lime/30"
          strokeWidth={3}
        />
        <Plus
          aria-hidden="true"
          className="absolute bottom-8 left-[4%] h-10 w-10 text-ecp-lime/20"
          strokeWidth={3}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-ecp-lime/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-ecp-lime">
              <GraduationCap size={14} aria-hidden="true" /> Escuela de Coaching Positivo
            </p>
            <h1 className="mt-6 text-balance text-5xl leading-[1.02] sm:text-7xl">
              Aprende a acompañar procesos de{" "}
              <span className="text-ecp-lime">transformación humana</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Una formación que integra psicología, coaching ontológico, psicología positiva,
              neurociencias y herramientas prácticas para acompañar a las personas a conocerse,
              desarrollar sus recursos y construir una vida con mayor bienestar y sentido
            </p>
            <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed">
              Formación, metodología y práctica para llevar el desarrollo humano a la vida real
            </p>
            <div className="mt-10">
              <a href="#programas" className={buttonPrimary}>
                Ver la oferta académica <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="mx-auto w-full max-w-xs md:max-w-sm">
            <img
              src="/images/logo-escuela-coaching.webp"
              alt="Logo de la Escuela de Coaching Positivo (ECP+)"
              className="w-full"
            />
          </Reveal>
        </div>
      </section>

      <div className="h-2 bg-ecp-lime" aria-hidden="true" />

      <Section
        eyebrow="Más que una Escuela"
        title="Una mirada integral del desarrollo humano"
        lead="En la Escuela de Coaching Positivo entendemos que acompañar a una persona requiere mucho más que hacer preguntas poderosas."
      >
        <Reveal className="max-w-3xl space-y-5 leading-relaxed">
          <p className="text-muted-foreground">
            Por eso integramos distintas disciplinas y herramientas:
          </p>
        </Reveal>
        <ul className="my-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {disciplines.map(({ title, text, icon: Icon, color }, i) => (
            <Reveal key={title} as="li" delay={i * 60}>
              <div
                className="flex h-full flex-col items-center rounded-2xl p-5 text-center text-ecp-navy shadow-[0_14px_30px_-22px_rgba(11,21,33,0.6)]"
                style={{ backgroundColor: color }}
              >
                <Icon size={40} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-snug">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <Reveal className="max-w-3xl space-y-5 leading-relaxed">
          <p className="text-muted-foreground">
            No buscamos formar coaches que repitan fórmulas. Buscamos desarrollar profesionales
            capaces de acompañar procesos con criterio, responsabilidad y humanidad.
          </p>
          <p className="font-semibold">
            Esta metodología nace de la integración de conocimientos y de más de 20 años de
            trayectoria profesional, incluyendo mi experiencia como psicóloga acompañando a más de
            2.000 personas en sus procesos de cambio, desarrollo y bienestar.
          </p>
        </Reveal>
      </Section>

      <div className="border-t border-border bg-muted">
        <Cultiva
          eyebrow="Nuestra metodología y fundamentos"
          title="El Método CULTIVA"
          description="Cada paso del método se estudia y se practica antes de avanzar al siguiente."
        />
      </div>

      {/* Certification, highlighted in navy */}
      <section id="programas" className="ecp-dark">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-20 md:grid-cols-[auto_1fr]">
          <span className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-ecp-lime text-ecp-lime">
            <Award size={52} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <Reveal>
            <p className="eyebrow">Formación Profesional</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Certificación en Coaching Positivo</h2>
            <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Aprende a acompañar procesos de transformación personal y profesional con una
                metodología propia que integra psicología, coaching, psicología positiva y
                neurociencias.
              </p>
              <p>
                A través del <strong className="text-foreground">Método CULTIVA</strong>,
                desarrollarás conocimientos, habilidades y herramientas para facilitar procesos de
                autoconocimiento, bienestar, cambio y desarrollo humano.
              </p>
              <p>
                Una formación que combina fundamentos, clases, ejercicios, aplicación práctica y
                espacios de acompañamiento para que no solo aprendas la metodología, sino que puedas
                llevarla a la práctica.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal>
            <h3 className="text-center font-display text-3xl uppercase text-ecp-lime sm:text-4xl">
              En esta formación vas a:
            </h3>
          </Reveal>
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {formationSteps.map(({ title, text, icon: Icon }, i) => (
              <Reveal
                key={title}
                as="li"
                delay={i * 60}
                className="flex flex-col items-center rounded-2xl bg-black p-6 text-center"
              >
                <Icon size={56} strokeWidth={1.25} className="text-ecp-lime" aria-hidden="true" />
                <p className="mt-5 font-display text-xl uppercase text-ecp-lime">
                  {i + 1}. {title}
                </p>
                <p className="mt-2 text-sm leading-snug text-ecp-cream">{text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {certification.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-ecp-lime px-4 py-2 text-sm font-semibold text-ecp-navy"
                >
                  <Icon size={16} aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Section eyebrow="Otros programas y cursos" title="Más formas de seguir aprendiendo">
        <CardGrid items={programs} />
        <KnowMore />
      </Section>

      <Section tinted eyebrow="Calendario" title="Próximas ediciones">
        <ul className="grid gap-4 md:grid-cols-2">
          {editions.map(({ title, date }, i) => (
            <Reveal
              key={title}
              as="li"
              delay={i * 60}
              className="flex items-start gap-5 rounded-2xl border border-border bg-card p-7"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ecp-navy text-ecp-lime">
                <CalendarDays size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{date}</p>
                <h3 className="mt-2 font-display text-xl">{title}</h3>
              </div>
            </Reveal>
          ))}
        </ul>
        <KnowMore />
      </Section>

      <Section eyebrow="Testimonios" title="Lo que cuentan nuestros alumnos">
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map(({ quote, author }) => (
            <Reveal key={author}>
              <figure className="h-full rounded-2xl border border-border bg-card p-7">
                <MessageSquareQuote size={28} className="text-accent-ink" aria-hidden="true" />
                <blockquote className="mt-4 leading-relaxed">“{quote}”</blockquote>
                <figcaption className="mt-5 font-semibold">— {author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tinted eyebrow="Preguntas frecuentes" title="Lo que suelen preguntarnos">
        <div className="max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-card p-5 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {faq.question}
                <Plus
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section id="campus" className="ecp-dark">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-md gap-5">
            <GraduationCap size={40} className="shrink-0 text-ecp-lime" aria-hidden="true" />
            <div>
              <p className="eyebrow">Campus</p>
              <h2 className="mt-3 text-3xl">Acceso para alumnos</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Ingresa con tus credenciales para continuar tu formación.
              </p>
            </div>
          </div>
          <StudentLogin />
        </div>
      </section>

      <CallToAction
        icon={GraduationCap}
        title="¿Quieres formarte con nosotros?"
        text="Escríbenos para recibir información sobre la formación que te interesa."
        action={
          <a href={mailto("Quiero información sobre una formación")} className={buttonPrimary}>
            Solicitar información <ArrowRight size={16} aria-hidden="true" />
          </a>
        }
      />
    </main>
  );
}
