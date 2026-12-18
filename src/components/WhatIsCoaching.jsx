import React from 'react';
import { WHATSAPP_URL } from '../lib/site';

const pillars = [
  {
    title: 'Una práctica de aprendizaje transformacional',
    text: 'Se centra en cómo observamos e interpretamos la realidad, porque desde ahí decidimos y actuamos.',
  },
  {
    title: 'Lenguaje, emociones y cuerpo',
    text: 'Trabaja sobre los tres dominios que sostienen la forma en que nos relacionamos, coordinamos y lideramos.',
  },
  {
    title: 'Nuevas formas de actuar y conversar',
    text: 'Habilita acciones y conversaciones que antes no estaban disponibles, para la persona y para el equipo.',
  },
  {
    title: 'No da respuestas',
    text: 'El coaching no le dice a nadie qué hacer: ayuda a que cada persona y cada equipo generen sus propias respuestas.',
  },
];

const notCoaching = [
  'No es terapia',
  'No es psicología',
  'No es motivación ni consejos',
  'No es para “arreglar” personas',
];

const roles = [
  {
    title: 'Coach',
    text: 'Persona entrenada para acompañar procesos de aprendizaje y transformación. No da consejos: escucha, pregunta, refleja y respeta.',
  },
  {
    title: 'Coachee',
    text: 'La persona o el equipo que llega con un quiebre, una inquietud o un deseo de cambio. Es quien lidera su propio proceso.',
  },
];

const Cross = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-terracota-dark" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path strokeLinecap="round" d="M7 7l10 10M17 7L7 17" />
  </svg>
);

const WhatIsCoaching = () => (
  <section id="que-es-coaching" aria-labelledby="que-es-coaching-titulo" className="section-crema section-padding">
    <div className="container-custom">
      <header className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Coaching ontológico</p>
        <h2 id="que-es-coaching-titulo" className="mt-4 font-heading">¿Qué es coaching?</h2>
        <p className="mt-5 text-base leading-relaxed text-tinta-soft md:text-lg">
          Una práctica de aprendizaje que trabaja sobre cómo observamos, interpretamos y actuamos, en lo individual y en los equipos.
        </p>
      </header>

      <ul className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
        {pillars.map((item) => (
          <li key={item.title} className="rounded-card border border-crema-dark bg-white p-6 shadow-soft md:p-7">
            <span className="mb-4 block h-1 w-10 rounded-full bg-terracota md:mb-5" aria-hidden="true" />
            <h3 className="font-heading text-xl font-medium leading-snug text-tinta md:text-[1.375rem]">{item.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-tinta-soft">{item.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid gap-8 rounded-card bg-papel p-6 shadow-soft md:mt-6 md:p-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h3 className="font-heading text-2xl font-medium text-tinta md:text-3xl">Qué no es</h3>
          <ul className="mt-5 space-y-3">
            {notCoaching.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-tinta">
                <Cross />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="rounded-r-2xl border-l-4 border-terracota bg-crema px-5 py-5 md:px-7 md:py-6">
          <p className="font-heading text-lg font-medium italic leading-snug text-tinta md:text-xl">
            “Los coaches ontológicos no desarrollan una práctica terapéutica. Su competencia no está en el dominio de la terapia sino en el dominio del aprendizaje.”
          </p>
          <footer className="mt-3 text-sm font-medium text-tinta-soft">Rafael Echeverría</footer>
        </blockquote>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 md:gap-5">
        {roles.map((item) => (
          <li key={item.title} className="rounded-card bg-bosque p-6 text-crema md:p-8">
            <h3 className="font-heading text-2xl font-medium text-crema md:text-3xl">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-crema/90">{item.text}</p>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-14 max-w-2xl border-t border-crema-dark pt-12 text-center md:mt-20">
        <h3 className="font-heading text-2xl font-medium text-tinta md:text-3xl">Contanos tu desafío</h3>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
          Escribinos por WhatsApp
          <span className="sr-only">, se abre en WhatsApp</span>
        </a>
      </div>
    </div>
  </section>
);

export default WhatIsCoaching;
