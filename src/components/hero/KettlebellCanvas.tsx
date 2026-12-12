export default function KettlebellCanvas() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[360px] sm:min-h-[460px] lg:min-h-[560px] select-none isolate">
      {/* Oversized, Low-Contrast CHOICE Lettering Behind Kettlebell */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden -z-20">
        <span className="font-[family-name:var(--font-heading)] font-black text-[140px] sm:text-[200px] lg:text-[260px] leading-none tracking-tighter text-[#F6F3EC]/[0.038] uppercase whitespace-nowrap select-none">
          CHOICE
        </span>
      </div>

      {/* Subtle Cobalt #244BE8 Edge Lighting Glow Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[520px] lg:h-[520px] rounded-full bg-[#244BE8]/25 blur-[100px] animate-pulse" />
      </div>

      {/* Cobalt Radial Lighting Sweep Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,75,232,0.3)_0%,transparent_70%)] pointer-events-none -z-10" />

      {/* Single Isolated Black Cast-Iron Kettlebell PNG (Uploaded Image) */}
      <div className="relative flex flex-col items-center justify-center w-80 h-80 sm:w-[440px] sm:h-[440px] lg:w-[540px] lg:h-[540px] xl:w-[600px] xl:h-[600px] z-10">
        <img
          src="https://storage.googleapis.com/webild/users/user_3N8DdondIlcPRkENdGgh1v9IcZa/uploaded-1797062363774-azf7v3e0.png"
          alt="Isolated black cast-iron kettlebell"
          className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(36,75,232,0.45)] drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] transition-transform duration-700 hover:scale-[1.02]"
        />
        {/* Soft Contact Shadow Underneath */}
        <div className="w-3/4 h-6 sm:h-8 rounded-[100%] bg-black/85 blur-md -mt-4 sm:-mt-6 pointer-events-none" />
      </div>
    </div>
  );
}
