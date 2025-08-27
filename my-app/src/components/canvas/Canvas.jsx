import Point from "../points/Point";
import "./Canvas.css";

export default function Canvas({ points, onClick }) {
  return (
    <div className="canvas" onClick={onClick}>
      {points.map((point, i) => (
        <Point key={i} x={point.x} y={point.y} color={point.color} />
      ))}
    </div>
  );
}
