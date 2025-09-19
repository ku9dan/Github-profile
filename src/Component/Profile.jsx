import React, { useEffect, useState } from 'react'

function Profile() {

  const [Profie, setProfie] = useState([]);

  const [Count, setCount] = useState(4);

  const [Input, setInput] = useState('');

  async function getProfile(){

    const response = await fetch(`https://api.github.com/users?per_page=${Count}`);

    const data = await response.json();

    setProfie(data);
  }

  useEffect(() => {
    getProfile();
  },[Count]);

  function handleSumbmit(){
    if(Input>0){
      setCount(Number(Input));
    } else {
      setCount(4);
    }
    
  }

  return (
    <>
  <div className='flex justify-center items-center mt-5'>
  <input
    onChange={(e)=> setInput(e.target.value)}
    className='outline-none border border-gray-300 rounded-l-md px-3 h-10 w-72'
    type="number"
    placeholder='Search here'
  />
  
  <button onClick={handleSumbmit}
    className='bg-zinc-800 text-white px-4 h-10 rounded-r-md hover:bg-zinc-700'
  >
    Search
  </button>
</div>
    <div className='grid md:grid-cols-4 gap-10 p-10 justify-center'>
      {
        Profie.map((data) => {
          return (
              <div className='border rounded-2xl w-60 overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg' key={data.id}>
              <img className='object-cover w-full' src={data.avatar_url} alt="Profile_img" />
              <h1 className='mt-2 text-center text-blue-500 uppercase text-2xl font-light'>{data.login}</h1>
              <a className='text-center bg-zinc-800 text-white hover:bg-blue-600 w-fit px-3 py-1 rounded-xl block m-4 mx-auto text-md font-light' href={data.html_url} target='_blank'>Go to Profile</a>
            </div>
          )
        })
      }
    </div>
    </>
  )
}

export default Profile