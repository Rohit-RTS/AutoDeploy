import { useLocation } from "react-router-dom"
import { Search } from "lucide-react";



export default function Header() {
const location = useLocation();

const pageName = location.pathname
    .split("/")
    .filter(Boolean)
    .pop() || "Overview";
 
    return<>
    
    
     <div className="h-22 bg-white shadow-sm   ml-64   flex justify-between items-center p-7">
           
        <div className="">

        <label htmlFor="overview" className="text-zinc-500">Overview - </label> 
        <label htmlFor="">{ pageName }</label>


       
        </div>
           
           <div>
            
                 <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 ml-5 ">
            <Search size={18} className="text-gray-500" />

            <input
                type="text"
                placeholder="Search anything..."
                className="w-full outline-none"
            />
        </div>
           
           
                      </div>
  
     </div>
      
     
    
    </>



}