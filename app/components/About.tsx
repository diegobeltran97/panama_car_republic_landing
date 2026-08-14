"use client";

import { useState } from "react";

const categories = [
  {
    id: "autos",
    title: "Autos",
    description:
      "Encuentra vehículos nuevos y usados de particulares y concesionarios en toda Panamá. Desde sedanes hasta pickups, SUVs y deportivos.",
    image: "/auto_about.png",
    alt: "Mascota de Panama Car Republic conduciendo un auto con placa UX24",
    cardBg: "#6C6F71", // gray image card
    pillBg: "#5F6264", // charcoal active pill
  },
  {
    id: "piezas",
    title: "Piezas",
    description:
      "Repuestos, accesorios y componentes para todo tipo de vehículo. Ya sea que estés buscando una pieza específica o equipando tu carro, aquí encuentras lo que necesitas sin complicaciones.",
    image: "/back_piezas.png",
    alt: "Mascota de Panama Car Republic sosteniendo un amortiguador coilover",
    cardBg: "#3D5CC4", // blue image card
    pillBg: "#3D5CC4", // blue active pill
  },
  {
    id: "coleccionables",
    title: "Coleccionables",
    description:
      "Para los verdaderos entusiastas. Modelos a escala, Hot Wheels, miniaturas y artículos de colección del mundo automotriz. Un espacio dedicado a los que viven y respiran la cultura del carro.",
    image: "/bg_coleciones.png",
    alt: "Mascota de Panama Car Republic sosteniendo un auto de colección a escala",
    cardBg: "#F5D2B2", // peach image card
    pillBg: "#C1562F", // rust active pill
  },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="bg-[#FBF6EC] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Heading + intro */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#231F20] mb-5"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            ¿Qué es Panama Car Republic?
          </h2>
          <p className="text-[#231F20]/70 text-sm sm:text-base leading-relaxed">
            Compra y vende con confianza. Panama Car Republic es el marketplace
            automotriz más completo y seguro de Panamá. Autos, piezas y
            coleccionables en un solo lugar, diseñado para los verdaderos
            amantes de los carro.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left — mascot card, background + image crossfade with the active category */}
          <div
            className="relative rounded-3xl min-h-[340px] overflow-hidden transition-colors duration-500 ease-out"
            style={{ backgroundColor: categories[active].cardBg }}
          >
            {categories.map((cat, i) => (
              <img
                key={cat.id}
                src={cat.image}
                alt={cat.alt}
                aria-hidden={i !== active}
                className={`absolute inset-0 h-full w-full object-contain p-8 drop-shadow-xl transition-opacity duration-500 ease-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Right — selectable category blocks */}
          <div className="flex flex-col justify-center gap-2">
            {categories.map((cat, i) => {
              const isActive = i === active;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  style={{ backgroundColor: isActive ? cat.pillBg : "transparent" }}
                  className={`text-left rounded-2xl p-7 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-black/30 ${
                    isActive ? "" : "hover:bg-black/[0.03]"
                  }`}
                >
                  <h3
                    className={`text-xl uppercase tracking-wide mb-3 transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#231F20]"
                    }`}
                    style={{ fontFamily: "var(--font-archivo)" }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed transition-colors duration-300 ${
                      isActive ? "text-white/90" : "text-[#231F20]/70"
                    }`}
                  >
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
