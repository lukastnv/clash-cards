import footballBackground from "@/assets/football/futebolbackground.png";

export function StadiumBackground() {
  return (
    <div className="absolute inset-0">
      <img
        src={footballBackground}
        alt="Football Stadium Background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Subtle overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/20 via-transparent to-transparent" />

      {/* Soft edge vignette for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-black/30 to-transparent" />
        <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    </div>
  );
}