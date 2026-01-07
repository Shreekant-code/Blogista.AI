"use client"
import { useEffect, useState } from "react"

const Blogspage=()=>{
  const [Blogs,setblogs]=useState([]);
  const [page,setpage]=useState(1);
  const [totalpages,settotalpage]=useState(1);


const limit=6;

  const fetchdata=async(pagenumber)=>{
    try {
     const res=await axios.get("/api/blog", {
  params: { page: pagenumber, limit }
});


console.log(res.data);
setblogs(res.data.data);
settotalpage(res.data.pagination.totalpages)


      
    } catch (error) {
      
  
      if (err.response) {
        setError(err.response.data?.message || "Server error");
      } else {
        setError("Network error");
      }
    } finally {
      setLoading(false);
    }
    }
  }



  useEffect(()=>{
    fetchdata(page)
  },[page])

  return(

    <>
    <section>
      <h2>All Blogs</h2>
    </section>

    <div className="flex"
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

export default Blogspage;