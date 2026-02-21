const elements = [
  { char: "💗", weight: 2 },
  { char: "💖", weight: 2 },
  { char: "✨", weight: 1 },
  { char: "🧸", weight: 1 },
  { char: "🍬", weight: 1 },
  { char: "🎈", weight: 1 },
  { char: "🌸", weight: 1 },
];

const FloatingElements = () => {
  const items = Array.from({ length: 25 }).map((_, i) => {
    const left = Math.random() * 100;
    const delay = Math.random() * 20;
    const size = Math.random() * 25 + 15;
    const duration = Math.random() * 10 + 20;
    const rotate = Math.random() * 360;
    const speed = Math.random() * 0.5 + 0.5;

    // Pick weighted element
    const totalWeight = elements.reduce((acc, el) => acc + el.weight, 0);
    let random = Math.random() * totalWeight;
    let element = elements[0].char;
    for (const el of elements) {
      if (random < el.weight) {
        element = el.char;
        break;
      }
      random -= el.weight;
    }

    return { i, left, delay, size, duration, element, rotate, speed };
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map((item) => (
        <span
          key={item.i}
          className="floating-element absolute bottom-[-50px]"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            fontSize: `${item.size}px`,
            filter: `blur(${Math.random() * 1}px)`,
            transform: `rotate(${item.rotate}deg)`,
          }}
        >
          {item.element}
        </span>
      ))}
    </div>
  );
};

export default FloatingElements;
