

export default function LeftNote(props:{ title:string, line1:string, line2:string, line3:string, line4:string }){
    return(
        <div className="text-left flex flex-col ml-40">
     
        <h3 className="text-white  text-lg">{props.title}</h3>
          <p className="mt-3 text-white text-sm ">{props.line1}</p>
       <p className="mt-3 text-white text-sm">{props.line2}</p>
        <p className="mt-3 text-white text-sm ">{props.line3}</p>
       <p className="mt-3 text-white text-xs  ">{props.line4}</p>
        
     </div>
    );
}