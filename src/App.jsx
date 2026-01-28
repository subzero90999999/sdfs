import Card from "./ui/Card";

const cards = [
  {
    num: 1,
    title: "Product Design",
    text: "Design beautiful and usable interfaces.",
  },
  {
    num: 2,
    title: "Frontend Development",
    text: "Build fast and interactive websites.",
  },
  {
    num: 3,
    title: "Backend Development",
    text: "Create reliable server-side logic.",
  },
];

export default function App() {
  return (
    <div className="container grid grid-cols-3 gap-8">
      {cards.map((item) => (
        <Card
          key={item.num}
          num={item.num}
          title={item.title}
          text={item.text}
        />
      ))}
    </div>
  );
}