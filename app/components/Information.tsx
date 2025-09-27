
  "use client";

 export default function PersonalInfo(props:{ line1:string, line2:string, line3:string, }) {
  return (
    <div className="text-left flex flex-col ">
     
         <p className="mt-3 text-black text-sm ">{props.line1}</p>
      <p className="mt-3 text-black text-sm">{props.line2}</p>
       <p className="mt-3 text-black text-sm ">{props.line3}</p>
      

    </div>
  );
}
