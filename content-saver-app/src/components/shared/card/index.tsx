export default function Card(props) {
  return (
    <div className="w-full bg-white rounded-lg min-h-20 shadow-lg py-5 border border-ocean-100">{props.children}</div>
  );
}
