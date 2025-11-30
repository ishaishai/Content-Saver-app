export default function Card(props) {
  return (
    <div className="w-full bg-white rounded-lg min-h-[100px] shadow-md py-5">{props.children}</div>
  );
}
