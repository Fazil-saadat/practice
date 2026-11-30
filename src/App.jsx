import { useState } from "react"


function App() {

  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState("light")


  return (
   <div className={`${theme} min-h-screen text-slate-900 dark:bg-slate-900 dark:text-white`}>
    <div className="flex justify-between item-center p-4 ">
      <div className = "font-bold">logo</div>
      <div className ="hidden sm:flex gap-2 uppercase ">
        <span>home</span>
        <span>about</span>
        <span>contact</span>
        <button className="text-2xl cursor-pointer "onClick={() => setTheme(theme === "light" ? "dark" : "light")}> 
        {theme === "light" ? "🌙": "🔆"}
        </button>
      </div>
      <button className="text-2xl cursor-pointer sm:hidden"onClick={() => setOpen(!open)}> ☰</button>
    </div>

    
    {open &&( 
    <div className ="flex flex-col gap-2 uppercasetext-slate-900 p-4 dark:bg-slate-900 dark:text-white items-center sm:hidden uppercase">
        <span>home</span>
        <span>about</span>
        <span>contact</span>
      <button className="text-2xl cursor-pointer sm:hidden"onClick={() => setTheme(theme === "light" ? "dark" : "light")}> 
        {theme === "light" ? "🌙": "🔆"}
        </button>

      </div>
)}
    <div className ="dark:bg-slate-900 dark:text-white grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-center p-6 font-semibold text-2xl sm:text-xl text-white">
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500">feature one</div>
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500">feature two</div>
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500">feature three</div>
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500">feature four</div>
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500" >feature five</div>
    <div className=" bg-slate-500 rounded p-4 hover:bg-slate-600 hover:scale-105 transition-all duration-500">feature six</div>

</div>
</div>
  )
}

export default App
