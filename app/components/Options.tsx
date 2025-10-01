export default function Option(props: {
  name1: string;
  name2: string;
  name3: string;
}) {
  return (
    <div className="mt-5">
      <button className="bg-red-600 w-20 h-10 rounded-2xl cursor-pointer ">
        {props.name1}
      </button>
      <button className="bg-red-600 w-20 h-10 rounded-2xl cursor-pointer ml-3 ">
        {props.name2}
      </button>
      <button className="bg-red-600 w-20 h-10 rounded-2xl cursor-pointer ml-3 ">
        {props.name3}
      </button>
    </div>
  );
}
