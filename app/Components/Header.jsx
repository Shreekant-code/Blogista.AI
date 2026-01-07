import Image from "next/image";
import { Adminbutton } from "./Adminbutton";
export const Header = () => {
  return (
    <header className=" h-[50px] md:h-[80px] bg-white shadow-md flex items-center px-1  md:px-10 flex items-center justify-between">
       <div className="flex items-center justify-center mr-6  ">
  <Image
    src="https://res.cloudinary.com/dtlessn0g/image/upload/v1763039682/Gemini_Generated_Image_1vajwa1vajwa1vaj-removebg-preview_vt5qix.png"
    alt="Logo"
    width={80}
    height={80}
  />
 <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
  Blogista<span className="text-indigo-600">.AI</span>
</h1>

</div>

<div className="">

</div>
<Adminbutton /> 
               

    </header>           

    );          

};  