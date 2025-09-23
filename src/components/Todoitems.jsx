
import tick from '../assets/tick.png' 
import not_tick from '../assets/not_tick.png' 
import delete_png from '../assets/delete.png'
 





const Todoitems = ({text, id , isComplete, deleteTodo, toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2'>

        <div onClick={() => {toggle(id)}} className='flex flex-1 items-center'>
            <img src={isComplete ? tick : not_tick} alt="tick-image" className='w-7'/>
            <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500  ${isComplete ? "line-through" : ""}`}>{text}</p>
        </div>

        <img onClick={() => {deleteTodo(id)}}src={delete_png} alt="" className='w-6 cursor-pointer'/>

    </div>
  )
}

export default Todoitems