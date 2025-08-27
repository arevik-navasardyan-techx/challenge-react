import "./Point.css";

export default function Point({ x, y, color }) {
  return (
    <div
      className="point"
      style={{
        left: x - 6,
        top: y - 6,
        backgroundColor: color,
      }}
    />
  );
}
