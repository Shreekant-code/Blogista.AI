import { Linkedin, Instagram, Github, Twitter } from "lucide-react";
export const Footer=()=>{
    return(
        <>
       <footer className="px-6 h-auto w-full bg-gray-600 flex flex-col md:flex-row justify-between items-center gap-6 py-6">


  <div>
    <h5 className="text-3xl font-extrabold tracking-tight text-white">
      Blogista<span className="text-red-800">.AI</span>
    </h5>
  </div>

  <div className="text-white flex">
    <input 
      type="email" 
      placeholder="Enter your email" 
      className="p-2 py-2 bg-white text-black font-bold outline-none rounded-l-md placeholder-black caret-black"
    />

    <button className="bg-blue-500 p-2 rounded-r-md hover:bg-blue-700">
      Subscribe
    </button>
  </div>


  <div className="flex justify-center gap-4 items-center">

    <a 
      href="https://www.linkedin.com/in/shreekant-yadav" 
      target="_blank"
      className="hover:scale-110 transition"
    >
      <Linkedin size={28} className="text-[#0A66C2]" />
    </a>

    <a 
      href="https://www.instagram.com/" 
      target="_blank"
      className="hover:scale-110 transition"
    >
      <Instagram size={28} className="text-[#E4405F]" />
    </a>

    <a 
      href="https://github.com/" 
      target="_blank"
      className="hover:scale-110 transition"
    >
      <Github size={28} className="text-black" />
    </a>

    <a 
      href="https://twitter.com/" 
      target="_blank"
      className="hover:scale-110 transition"
    >
      <Twitter size={28} className="text-black" />
    </a>

  </div>

  


</footer>


        
        
        
        

        </>
    )
}