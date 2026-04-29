import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'

const AddMovies = () => {
    const[title,setTitle]=useState()
    const[rating,setRating]=useState()
    const[description,setDescription]=useState()

     const navigate = useNavigate()

    const handleMovies=(e)=>{
        e.preventDefault()
        const newMovie={
            id: Date.now(),
            title:title,
            rating:rating,
            description:description
        }

        const OldMovies=JSON.parse(localStorage.getItem("moviesData")||[])

        const updatedMovies=[...OldMovies,newMovie]

        localStorage.setItem("moviesData",JSON.stringify(updatedMovies))

        navigate("/")

    }



  return (
    <div className='box p-5 bg-dark h-100vh'>
<Link to={'/'} className="btn btn-outline-info rounded-pill px-4">
                    Go Back
                  </Link>

    <div className="container h-100 w-75 p-5 mt-5" style={{border:"1px solid black",backgroundColor:"white"}}>
        <div><button></button></div>
        <div className="heading text-center text-warning"><h1>Add New Movies</h1><hr /></div>
    <form onSubmit={handleMovies}>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label text-danger">Title</label>
    <input type="text" className="form-control bg-dark text-white" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e)=>setTitle(e.target.value)}/>
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label text-danger">Rating</label>
    <input type="number" className="form-control bg-dark text-white" id="exampleInputPassword1" onChange={(e)=>setRating(e.target.value)}/>
  </div>

  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label text-danger">Description</label>
    <input type="text" className="form-control bg-dark text-white" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e)=>setDescription(e.target.value)}/>
  </div>
  
  <button type="submit" className="btn btn-warning">Add Movies</button>
</form>
</div>
</div>
  )
}

export default AddMovies