type InputProps = {
  value: string | number;
  handleChange: (val: string) => void;
  placeholder: string;
  type?: "text" | "number" | "email" | "password";
  icon?: React.ReactNode;
};

export default function Input(props: InputProps) {
  return (
    <div className="w-full relative">
      {props.icon ? (
        <span className="absolute inset-y-0 left-2 flex items-center pl-3 text-ocean-400">
          {props.icon}
        </span>
      ) : (
        <></>
      )}
      <input
        type={props.type}
        placeholder={props.placeholder}
        value={props.value ?? ''}
        onChange={(e) => props.handleChange(e.target.value)}
        className="block w-full pl-10 pr-3 py-2 border border-ocean-200 rounded-md shadow-sm focus:ring-ocean-500 focus:border-ocean-500 hover:border-ocean-300 transition-colors sm:text-sm"
      />
    </div>
  );
}
