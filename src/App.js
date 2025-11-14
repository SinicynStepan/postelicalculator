
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";

import { activeButtonColor, enactiveButtonColor } from "./button_color";

import './style/App.css';


export default function App() {

  function retButtonColor(param) {
    if (param)
      return {  backgroundColor: activeButtonColor  }
    return {  backgroundColor: enactiveButtonColor  }
  }


  return (
    <div className='App'>
      <button 
        className='prev-button'
        style={retButtonColor(false)}
        // onClick={}
      >{/* кнопка назад */}
        <FaArrowLeftLong className='arrow a-prev'/>к предыдущему
      </button>
      <div
        className='App_container'
      >
        контейнер
      </div>{/* контейнер для вопросов */}
      <button 
        className='next-button'
        style={retButtonColor(false)}
        // onClick={}
      >{/* кнопка вперёд */}
        следующий шаг<FaArrowRightLong className='arrow a-next'/>
      </button>
    </div>
  );
}