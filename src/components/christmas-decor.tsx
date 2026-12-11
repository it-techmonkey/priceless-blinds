// Christmas snowfall and sale label for the homepage hero. Snowflake values are
// calculated without Math.random so the server and browser render identical markup.

const snowflakes = Array.from({ length: 40 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  size: 2 + (index % 4),
  duration: 9 + ((index * 5) % 8),
  delay: -((index * 11) % 17),
  opacity: 0.45 + (index % 5) * 0.1,
}));

export function HeroChristmasDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {snowflakes.map((flake, index) => (
        <span
          key={index}
          className="christmas-snow absolute -top-2 rounded-full bg-white"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function SeasonHeading({ children }: { children: string }) {
  return (
    <p className="mb-5 flex items-center gap-3 whitespace-nowrap font-heading text-xl font-bold uppercase leading-8 tracking-[0.1em] md:gap-4 md:tracking-[0.16em] text-[#f1d58a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] md:text-[32px] md:leading-10">
      <span aria-hidden="true" className="h-px w-6 bg-[#f1d58a]/70 md:hidden" />
      {children}
      <span aria-hidden="true" className="h-px w-6 bg-[#f1d58a]/70 md:w-16" />
    </p>
  );
}
