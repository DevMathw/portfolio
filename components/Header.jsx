"use client";
import Image from "next/image";
import { getTexts } from "@/components/language/texts";

/**
 * Header — sección hero
 * - Dos columnas: propuesta de valor + medallón de marca
 * - Fila de datos duros (experiencia, stack, zona horaria) bajo los CTA:
 *   es lo que un reclutador busca en los primeros segundos y antes había
 *   que leer hasta "Sobre mí" para encontrarlo
 * - La retícula de fondo y el halo lima los dibuja el CSS (.hero::before /
 *   ::after), sin cargar ninguna imagen
 * - El CV vive en About: es material secundario y aquí competía con la
 *   llamada a la acción
 */

export default function Header({ language }) {
  const t = getTexts(language).header;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        {/* Columna de contenido */}
        <div>
          <div className="hero-label fade-up" data-delay="0">
            <span className="status-dot" aria-hidden="true" />
            <span className="hero-status-text">{t.status}</span>
          </div>

          <h1 className="fade-up" data-delay="1">
            {t.headline} <span className="accent">{t.headlineAccent}</span>
          </h1>

          <p className="hero-subtitle fade-up" data-delay="2">
            {t.role}
          </p>

          <div className="hero-ctas fade-up" data-delay="3">
            <button className="btn btn-primary" onClick={() => scrollTo("contact")}>
              {t.cta1}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button className="btn btn-ghost" onClick={() => scrollTo("work")}>
              {t.cta2}
            </button>
          </div>

          {/* <dl> y no <div>: son pares término/valor, y así un lector de
              pantalla los anuncia emparejados. */}
          <dl className="hero-meta fade-up" data-delay="4">
            {t.meta.map((item) => (
              <div className="hero-meta-item" key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Medallón de marca. La imagen ya viene recortada en círculo con
            su anillo lima; el arco exterior lo añade el CSS. */}
        <div className="hero-image-wrap fade-up" data-delay="2">
          <Image
            src="/brand/robot.webp"
            alt={t.imageAlt}
            width={760}
            height={760}
            sizes="(max-width: 768px) 210px, 340px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
