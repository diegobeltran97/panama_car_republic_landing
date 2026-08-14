"use client";

import { useNewsletterSignup } from "../hooks/useNewsletterSignup";

export default function Hero() {
  const {
    email,
    setEmail,
    message,
    status,
    submitted,
    isSubmitting,
    handleSubmit,
  } = useNewsletterSignup("hero");

  return (
    <section className="bg-[#FBF6EC] pt-16">
      <div className="px-4 sm:px-8 pt-4 pb-10">
        {/* Yellow card */}
        <div className="max-w-7xl mx-auto bg-[#FFD666] rounded-3xl px-5 sm:px-12 pt-12 sm:pt-16 pb-14 overflow-hidden">
          {/* Centered copy */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block bg-[#7968C0] text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              Coming soon
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl uppercase leading-[1.05] tracking-tight text-[#231F20] mb-5"
              style={{ fontFamily: "var(--font-archivo)" }}
            >
              El marketplace automotriz de Panamá llega pronto
            </h1>
            <p className="text-[#231F20]/80 text-base sm:text-lg mb-7">
              Sé el primero en saber cuándo lanzamos.
            </p>

            {submitted ? (
              <div className="inline-block bg-[#231F20] text-white rounded-lg px-6 py-4">
                <p className="font-bold">
                  {message}{" "}
                  <span className="text-[#F5C800]">{email}</span>
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  required
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 rounded-md border border-[#231F20]/40 bg-white/20 text-[#231F20] placeholder-[#231F20]/50 text-sm outline-none focus:border-[#231F20] transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#231F20] text-white px-5 py-2.5 rounded-md font-semibold text-sm whitespace-nowrap hover:bg-[#3a3535] transition-colors disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Enviando..." : "Reserva tu lugar"}
                </button>
              </form>
            )}

            {status === "error" && (
              <p className="mt-3 text-sm font-semibold text-[#E2452F]" role="alert">
                {message}
              </p>
            )}

            <p className="mt-4 text-[#231F20]/60 text-[11px]">
              Al hacer clic en Reserva tu lugar, confirma que acepta nuestros
              Términos y Condiciones.
            </p>
          </div>

          {/* COMPRA / VENDE / ARRANCA stacked banners */}
          <div
            className="mt-12 sm:mt-16 flex flex-col items-center select-none"
            aria-hidden="true"
          >
            <div className="w-fit bg-[#2563EB] rounded-2xl px-8 sm:px-14 py-3 sm:py-5 -rotate-[12deg] sm:-translate-x-8 lg:-translate-x-20 relative z-[2]">
              <span
                className="block text-white uppercase leading-none text-6xl sm:text-8xl lg:text-[9rem]"
                style={{ fontFamily: "var(--font-archivo)" }}
              >
                COMPRA
              </span>
            </div>
            <div className="w-fit bg-[#3B3B3B] rounded-2xl px-8 sm:px-14 py-3 sm:py-5 -rotate-[7deg] sm:translate-x-16 lg:translate-x-44 relative z-[3] -mt-6 sm:-mt-12">
              <span
                className="block text-white uppercase leading-none text-6xl sm:text-8xl lg:text-[9rem]"
                style={{ fontFamily: "var(--font-archivo)" }}
              >
                VENDE
              </span>
            </div>
            <div className="w-fit bg-[#E2452F] rounded-2xl px-8 sm:px-14 py-3 sm:py-5 -rotate-[4deg] sm:-translate-x-4 lg:-translate-x-10 relative z-[1] -mt-4 sm:-mt-6">
              <span
                className="block text-white uppercase leading-none text-6xl sm:text-8xl lg:text-[9rem]"
                style={{ fontFamily: "var(--font-archivo)" }}
              >
                ARRANCA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
