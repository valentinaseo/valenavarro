'use client';

import { useLang } from '@/context/LanguageContext';
import styles from './sobre-mi.module.css';

interface Props {
  whatsappUrl: string;
}

const content = {
  es: {
    label: 'Sobre mí',
    hook: {
      title: 'Hay un momento en que te das cuenta de que algo no encaja.',
      text: 'No es un momento dramático, ni una crisis evidente. Es más silencioso que eso. Es cuando te preguntas: ¿esto es lo que quería? ¿Esto es todo? ¿Hay algo más?. Yo lo viví. Y en lugar de ignorarlo, decidí escucharlo.',
    },
    who: {
      title: 'Quién soy',
      p1: 'Soy una mujer que se mueve por propósito. Estoy en una búsqueda constante de crecimiento y expansión a través del autoconocimiento. No tengo todas las respuestas, pero sí muchas preguntas… y la decisión de hacerme cargo de ellas.',
      p2: 'Lo que aprendo en el camino —en mis procesos personales, en lo que investigo, en lo que vivo— lo comparto aquí. Este espacio es una forma de transformar lo que atravieso en algo que también pueda servirle a alguien más.',
    },
    building: {
      title: 'Qué estoy construyendo',
      p1: 'Después de trabajar durante más de 10 años en una rutina de 8 a 5, tomé la decisión de salir de lo conocido para empezar algo propio junto a mi esposo.',
      p2: 'Desde entonces, llevo más de un año en una nueva etapa de mi vida: una etapa de preguntas, de incomodidad, de búsqueda… pero también de sentido. No es un camino lineal. Es un proceso real de reconstrucción, de entender qué quiero, cómo quiero vivir y quién quiero ser. Y este espacio nació en medio de ese proceso.',
    },
    why: {
      title: 'Por qué escribo',
      p1: 'Durante casi 6 años sentí que estaba bloqueada frente a uno de mis mayores sueños: crear algo propio donde pudiera ayudar a otros desde mi historia.',
      p2: 'Este espacio es mi forma de dejar de posponerme. Es mi lugar creativo para pensar, escribir, ordenar lo que siento y compartirlo. Escribo porque creo que lo que vivimos, incluso lo difícil, puede transformarse en algo útil. Porque alguien allá afuera puede estar sintiendo lo mismo… y encontrar aquí un poco de claridad, compañía o dirección.',
      p3: 'No escribo desde la perfección. Escribo desde el proceso. Si algo de lo que encuentras aquí te hace sentir menos solo, o te ayuda a entenderte un poco más, entonces ya tiene sentido.',
    },
    pillars: {
      title: 'Qué comparto',
      intro: 'Este espacio gira alrededor de una idea: construir una vida con intención mientras aprendo, me cuestiono y creo.',
      items: [
        {
          title: 'Crecimiento personal y autoconocimiento',
          desc: 'Escribo sobre el proceso de entenderme a mí misma. Journaling, claridad emocional, hábitos y cambios internos. No desde la teoría, sino desde lo que vivo.',
          keywords: '"cómo conocerse a uno mismo", "preguntas para reflexionar", "claridad emocional"',
        },
        {
          title: 'Reflexiones sobre la vida real',
          desc: 'El lado más humano del blog. Dudas, momentos reales, sentirse perdido, cuestionarse, buscar propósito. No enseño desde arriba, acompaño desde la experiencia.',
          keywords: '"me siento perdido en mi vida", "no sé qué hacer", "cómo encontrar propósito"',
        },
        {
          title: 'Vida independiente y proyectos',
          desc: 'Cómo estoy construyendo una nueva etapa después de dejar lo seguro. Emprender en pareja, proyectos digitales, enfrentar la incertidumbre. Proceso real.',
          keywords: '"cómo empezar un proyecto personal", "dejar mi trabajo para emprender"',
        },
        {
          title: 'SEO y contenido aplicado',
          desc: 'El SEO y la creación de contenido hacen parte de mi vida, pero los comparto desde un enfoque práctico: cómo los aplico en proyectos reales, no desde lo técnico.',
          keywords: '"SEO para principiantes", "cómo crear contenido que atraiga personas"',
        },
      ],
    },
    diff: {
      title: 'Por qué esto es diferente',
      items: [
        'No soy gurú ni experta certificada.',
        'No tengo todas las respuestas.',
        'No enseño desde la perfección.',
        'Comparto desde mi experiencia real, incluyendo lo que no funciona.',
        'Esto es un proceso, no una marca construida.',
      ],
    },
    closing: {
      title: 'Construir una vida con intención',
      text: 'Eso es lo que intento hacer cada día. Y mientras lo hago, lo escribo. Porque documentar el proceso también es parte del camino. Si llegaste hasta aquí, quizás algo de esto te resuena. Si es así, bienvenida. Estás en el lugar correcto.',
      cta: 'Hablemos por WhatsApp',
    },
  },
  en: {
    label: 'About me',
    hook: {
      title: 'There is a moment when you realize something doesn\'t fit.',
      text: 'It\'s not dramatic. Not an obvious crisis. It\'s quieter than that. It\'s when you ask yourself: is this what I wanted? Is this all there is? Is there something more? I lived that moment. And instead of ignoring it, I chose to listen.',
    },
    who: {
      title: 'Who I am',
      p1: 'I\'m a woman who moves by purpose. I\'m in a constant search for growth and expansion through self-knowledge. I don\'t have all the answers, but I have many questions… and the decision to take responsibility for them.',
      p2: 'What I learn along the way—in my personal processes, in what I research, in what I live—I share here. This space is a way to transform what I go through into something that might also serve someone else.',
    },
    building: {
      title: 'What I\'m building',
      p1: 'After working for more than 10 years in a 9-to-5 routine, I made the decision to step out of the familiar to start something of my own alongside my husband.',
      p2: 'Since then, I\'ve been in a new stage of my life for over a year: a stage of questions, discomfort, search… but also meaning. It\'s not a linear path. It\'s a real process of rebuilding, of understanding what I want, how I want to live, and who I want to be. And this space was born in the middle of that process.',
    },
    why: {
      title: 'Why I write',
      p1: 'For nearly 6 years I felt blocked in front of one of my biggest dreams: creating something of my own where I could help others through my story.',
      p2: 'This space is my way of stopping to postpone myself. It\'s my creative place to think, write, organize what I feel and share it. I write because I believe that what we live, even the difficult things, can be transformed into something useful. Because someone out there may be feeling the same… and find here a bit of clarity, companionship, or direction.',
      p3: 'I don\'t write from perfection. I write from the process. If something you find here makes you feel less alone, or helps you understand yourself a little more, then it already makes sense.',
    },
    pillars: {
      title: 'What I share',
      intro: 'This space revolves around one idea: building a life with intention while I learn, question myself, and create.',
      items: [
        {
          title: 'Personal growth and self-knowledge',
          desc: 'I write about the process of understanding myself. Journaling, emotional clarity, habits and internal changes. Not from theory, but from what I live.',
          keywords: '"how to know yourself", "questions for reflection", "emotional clarity"',
        },
        {
          title: 'Real life reflections',
          desc: 'The most human side of the blog. Doubts, real moments, feeling lost, questioning yourself, searching for purpose. I don\'t teach from above, I accompany from experience.',
          keywords: '"I feel lost in my life", "I don\'t know what to do", "how to find purpose"',
        },
        {
          title: 'Independent life and projects',
          desc: 'How I\'m building a new chapter after leaving the safe path. Entrepreneurship as a couple, digital projects, facing uncertainty. Real process.',
          keywords: '"how to start a personal project", "leaving my job to start a business"',
        },
        {
          title: 'SEO and content in practice',
          desc: 'SEO and content creation are part of my life, but I share them from a practical angle: how I apply them in real projects, not from the technical side.',
          keywords: '"SEO for beginners", "how to create content that attracts people"',
        },
      ],
    },
    diff: {
      title: 'Why this is different',
      items: [
        'I\'m not a guru or a certified expert.',
        'I don\'t have all the answers.',
        'I don\'t teach from perfection.',
        'I share from real experience, including what doesn\'t work.',
        'This is a process, not a polished brand.',
      ],
    },
    closing: {
      title: 'Building a life with intention',
      text: 'That\'s what I try to do every day. And as I do it, I write about it. Because documenting the process is also part of the journey. If you made it here, maybe something in this resonates. If so, welcome. You\'re in the right place.',
      cta: 'Let\'s talk on WhatsApp',
    },
  },
};

export default function AboutClient({ whatsappUrl }: Props) {
  const { lang } = useLang();
  const c = content[lang];

  return (
    <div className={styles.page}>
      {/* === HERO === */}
      <header className={styles.hero}>
        <div className="container container--content">
          <p className={styles.label}>{c.label}</p>
          <h1 className={styles.hookTitle}>{c.hook.title}</h1>
          <p className={styles.hookText}>{c.hook.text}</p>
        </div>
      </header>

      {/* === WHO === */}
      <section className={`section ${styles.section}`}>
        <div className="container container--content">
          <div className={styles.block}>
            <h2 className={styles.blockTitle}>{c.who.title}</h2>
            <p className={styles.blockText}>{c.who.p1}</p>
            <p className={styles.blockText}>{c.who.p2}</p>
          </div>
        </div>
      </section>

      {/* === BUILDING === */}
      <section className={`section ${styles.sectionAlt}`}>
        <div className="container container--content">
          <div className={styles.block}>
            <h2 className={styles.blockTitle}>{c.building.title}</h2>
            <p className={styles.blockText}>{c.building.p1}</p>
            <p className={styles.blockText}>{c.building.p2}</p>
          </div>
        </div>
      </section>

      {/* === WHY I WRITE === */}
      <section className={`section ${styles.section}`}>
        <div className="container container--content">
          <div className={styles.block}>
            <h2 className={styles.blockTitle}>{c.why.title}</h2>
            <p className={styles.blockText}>{c.why.p1}</p>
            <p className={styles.blockText}>{c.why.p2}</p>
            <p className={`${styles.blockText} ${styles.blockHighlight}`}>{c.why.p3}</p>
          </div>
        </div>
      </section>

      {/* === PILLARS === */}
      <section className={`section ${styles.pillarsSection}`}>
        <div className="container">
          <header className={styles.pillarsHeader}>
            <h2 className={styles.pillarsTitle}>{c.pillars.title}</h2>
            <p className={styles.pillarsIntro}>{c.pillars.intro}</p>
          </header>
          <div className={styles.pillarsGrid}>
            {c.pillars.items.map((item, i) => (
              <div key={i} className={styles.pillarCard}>
                <span className={styles.pillarNumber}>0{i + 1}</span>
                <h3 className={styles.pillarTitle}>{item.title}</h3>
                <p className={styles.pillarDesc}>{item.desc}</p>
                <p className={styles.pillarKeywords}>{item.keywords}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === DIFFERENTIATION === */}
      <section className={`section ${styles.diffSection}`}>
        <div className="container container--content">
          <h2 className={styles.diffTitle}>{c.diff.title}</h2>
          <ul className={styles.diffList}>
            {c.diff.items.map((item, i) => (
              <li key={i} className={styles.diffItem}>
                <span className={styles.diffCheck} aria-hidden="true">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* === CLOSING === */}
      <section className={`section ${styles.closingSection}`}>
        <div className="container container--content">
          <div className={styles.closing}>
            <h2 className={styles.closingTitle}>{c.closing.title}</h2>
            <p className={styles.closingText}>{c.closing.text}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              {c.closing.cta}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
