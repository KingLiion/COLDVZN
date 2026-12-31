const flakes = Array.from({ length: 48 }, (_, index) => ({
  left: (index * 37.7) % 100 + '%',
  width: 1 + (index % 3) * 0.7,
  animationDelay: -(index * 3.13) + 's',
  animationDuration: 9 + (index * 7) % 13 + 's',
  opacity: 0.16 + (index % 5) * 0.09,
}));

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
}
