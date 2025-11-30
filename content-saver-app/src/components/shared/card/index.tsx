export default function Card(props) {
  return (
    <div className="w-full bg-white rounded-lg min-h-[100px] px-4 py-2 shadow-md">{props.children}</div>
  );
}
