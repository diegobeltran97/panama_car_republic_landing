import Reveal from "./Reveal";

const gold = "#CAA34B";
const ink = "#231F20";

function RocketIcon() {
  return (
    <svg
      className="w-7 h-7 text-[#231F20]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="w-7 h-7 text-[#231F20]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg
      className="w-7 h-7 text-[#231F20]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  );
}

function ToolsIcon() {
  return (
    <svg
      className="w-7 h-7 text-[#231F20]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Wrench */}
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      {/* Hammer crossing the wrench */}
      <path d="M17.5 15 22 19.5a1.5 1.5 0 0 1-2 2.2L15.5 17" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg
      className="w-7 h-7 text-[#231F20]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Solid triangular pennant */}
      <path d="M6 4h13l-3 4 3 4H6" fill="currentColor" stroke="none" />
      <line x1="6" y1="2" x2="6" y2="22" />
    </svg>
  );
}

const milestones = [
  {
    date: "JUNIO–AGOSTO",
    title: "INVENTARIO",
    description:
      "Estamos construyendo la infraestructura que va a soportar miles de publicaciones, desde el registro hasta los primeros inventarios cargados.",
    icon: RocketIcon,
  },
  {
    date: "AGOSTO",
    title: "MARKETPLACE",
    description:
      "El corazón de PCR. El espacio donde particulares y empresas van a conectar para comprar y vender.",
    icon: CalendarIcon,
  },
  {
    date: "AGO–SEP",
    title: "PÁGINAS PÚBLICAS",
    description:
      "Las páginas que el público va a ver, listados, perfiles y todo lo que hace que PCR se sienta como un verdadero marketplace.",
    icon: LightbulbIcon,
  },
  {
    date: "PRÓXIMAMENTE",
    title: "MÁS HERRAMIENTAS EN CAMINO",
    description:
      "Paneles pensados para empresas y particulares, carga rápida de inventario y comunicación directa para que publicar en PCR sea más simple que nunca.",
    icon: ToolsIcon,
  },
  {
    date: "2026",
    title: "LANZAMIENTO",
    description:
      "El marketplace que la comunidad automotriz de Panamá estaba esperando está a punto de llegar. Tú puedes ser parte desde el primer día.",
    icon: FlagIcon,
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="bg-[#FBF6EC] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-16 items-start">
          {/* Left column — intro */}
          <Reveal>
            <p
              className="text-xs font-bold tracking-wide text-[#231F20] mb-4"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Roadmap
            </p>
            <h2
              className="text-4xl sm:text-5xl lg:text-[3.25rem] uppercase tracking-tight text-[#231F20] leading-[0.95] mb-5"
              style={{ fontFamily: "var(--font-archivo)" }}
            >
              Lo que viene
            </h2>
            <p className="text-[#231F20]/70 text-sm sm:text-base leading-relaxed max-w-md">
              Estamos construyendo el Marketplace de autos que Panamá necesita.
              Este es el camino hacia el lanzamiento.
            </p>
          </Reveal>

          {/* Right column — timeline */}
          <div className="relative">
            <div
              className="absolute left-[5px] top-2 bottom-2 w-px bg-[#231F20]/70"
              aria-hidden
            />

            <div className="flex flex-col gap-12 sm:gap-16">
              {milestones.map((milestone) => {
                const Icon = milestone.icon;
                return (
                  <Reveal
                    key={milestone.title}
                    className="flex gap-8 sm:gap-10"
                  >
                    <div className="relative flex-shrink-0 pt-1.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full z-10 relative"
                        style={{ backgroundColor: gold }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="mb-3">
                        <Icon />
                      </div>
                      <p
                        className="text-3xl sm:text-4xl leading-none mb-2 uppercase"
                        style={{
                          fontFamily: "var(--font-archivo) ",
                          color: ink,
                        }}
                      >
                        {milestone.date}
                      </p>
                      <h3
                        className="text-sm sm:text-base uppercase tracking-wide mb-3"
                        style={{
                          fontFamily: "var(--font-archivo)",
                          color: gold,
                        }}
                      >
                        {milestone.title}
                      </h3>
                      <p className="text-[#231F20]/70 text-sm leading-relaxed max-w-lg">
                        {milestone.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
