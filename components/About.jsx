"use client";
import { getTexts } from "@/components/language/texts";

/**
 * About
 * - Bio + stack principal y tecnologías secundarias, como chips
 *
 * Las animaciones on-scroll las gestiona el observer único de SiteContent.
 */

// Sin porcentajes: un "95%" autoasignado no es comprobable y a un cliente
// no le dice nada. Qué usas a diario sí.
//
// Agrupado por categoría: antes eran 15 chips en una fila indiferenciada
// donde PHP y "UX / UI" pesaban lo mismo. `core` marca lo que se usa a
// diario y se pinta en lima; el resto queda en segundo plano.
const STACK = [
  {
    group: "backend",
    items: [
      { name: "PHP", core: true },
      { name: "Node.js", core: true },
      { name: "MySQL", core: true },
      { name: "PostgreSQL", core: true },
      { name: "CodeIgniter" },
      { name: "Python" },
      { name: "Django" },
      { name: "APIs REST" },
    ],
  },
  {
    group: "frontend",
    items: [
      { name: "JavaScript", core: true },
      { name: "React", core: true },
      { name: "TypeScript" },
      { name: "Next.js" },
      { name: "UX / UI" },
    ],
  },
  {
    group: "tooling",
    items: [{ name: "Git / GitHub" }, { name: "AI" }],
  },
];

const CV_FILES = {
  en: "/cv_mat_en.pdf",
  es: "/cv_mat_es.pdf",
};

export default function About({ language }) {
  const t = getTexts(language).about;

  return (
    <section className="section" id="about">
      <div className="container">
        <span className="section-label fade-up">{t.label}</span>

        <div className="about-grid">
          {/* Bio */}
          <div className="fade-up" data-delay="1">
            <h2 className="section-title">{t.label}</h2>
            <p className="about-bio">{t.bio}</p>

            {/* El CV es material secundario: vive aquí, junto a la bio, y no
                compitiendo con la llamada a la acción del hero. */}
            <a
              className="cv-link"
              href={CV_FILES[language] ?? CV_FILES.en}
              download
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {t.cvLink}
            </a>
          </div>

          {/* Stack, agrupado */}
          <div className="fade-up" data-delay="2">
            <p className="section-label section-label--block">{t.skillsTitle}</p>
            <div className="stack-groups">
              {STACK.map((cat) => (
                <div key={cat.group}>
                  <span className="stack-group-title">
                    {t.stackGroups[cat.group]}
                  </span>
                  <div className="skill-tags">
                    {cat.items.map((tech) => (
                      <span
                        key={tech.name}
                        className={`skill-tag${tech.core ? " skill-tag--core" : ""}`}
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
