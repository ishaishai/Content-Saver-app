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
        <span className="absolute inset-y-0 left-2 flex items-center pl-3">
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
        className="block w-full pl-10 pr-3 py-2 border border-gray-100 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />
    </div>
  );
}
