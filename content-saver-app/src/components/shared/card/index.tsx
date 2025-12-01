export default function Card(props) {
  return (
    <div className="w-full bg-white rounded-lg min-h-20 shadow-md py-5">{props.children}</div>
  );
}
