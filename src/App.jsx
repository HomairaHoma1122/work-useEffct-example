import { useEffect, useState } from "react"

export default function App(){
  const [w,setW] = useState(window.innerWidth)
  useEffect(()=> {
    function handleRS(){
      setW(window.innerWidth)
    }
    window.addEventListener("resize", handleRS)
    return () => {
      window.addEventListener("resize", handleRS)
    }
  },[])
  return (
   <div>
    <h1>width is {w} Px</h1>
   </div>
  )
}