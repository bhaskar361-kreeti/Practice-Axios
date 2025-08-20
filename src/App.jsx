import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [images, setImages] = useState([])



  const getData = ()=>{
    const response = axios.get('https://picsum.photos/v2/list')
    response
    .then((response)=>{
      console.log(response.data);
      setImages(response.data)
    })
    .catch((err)=>console.log(err)
    )
    
  }


  const showAllImages = ()=>{
    return images.map((elem)=>(
      <div key={elem.id} className='w-full h-full flex justify-between items-center'>
        <img src={elem.download_url} alt=""
        className="w-60 h-60 object-cover rounded-lg mb-10" />
        <h1>{elem.author}</h1>
      </div>
    ))
  }

  return (
    <>
      <div className='w-full h-full bg-black text-white flex justify-center items-center flex-col'>
        <h1 className='text-2xl font-bold'>hello React</h1>
        <button onClick={getData}
        className='bg-teal-600 mt-10 
        rounded-xl  
        text-white font-bold 
        text-xl px-6 py-4'>
          Get Data
        </button>
        {/* <div className='images w-4/5 h-4/5 p-4 bg-gray-800 mt-10 flex justify-center items-center flex-col'> */}
          {showAllImages()}
        {/* </div> */}
      </div>
    </>
  )
}

export default App
