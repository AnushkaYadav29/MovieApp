import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaStar } from "react-icons/fa6";

const MovieDetails = () => {

  const { id } = useParams(); 
  const navigate = useNavigate();

  const movies = JSON.parse(localStorage.getItem("moviesData")) || []

  const movie = movies.find((p) => p.id == id); 

  if (!movie) return <h2 className="text-center mt-5">Movie Not Found</h2>

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", paddingTop: "50px" }}>

      <div className="container d-flex justify-content-center">

        <div 
          className="card p-4"
          style={{
            width: "500px",
            background: "#1e293b",
            color: "white",
            borderRadius: "15px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
          }}
        >

          <h2 className="text-center mb-3" style={{ color: "#facc15" }}>
             Movie Details
          </h2>

          <hr style={{ borderColor: "#444" }} />

          <h3 className="mb-3">
            <span style={{ color: "#38bdf8" }}>Title:</span> {movie.title}
          </h3>

         
          <div className="mb-3">
            <span style={{ color: "#38bdf8" }}>Rating:</span>{" "}
            {[...Array(5)].map((_, i) => (
              <FaStar 
                key={i} 
                color={i < movie.rating ? "#facc15" : "#555"} 
              />
            ))}
          </div>

          <p className="mb-4">
            <span style={{ color: "#38bdf8" }}>Description:</span><br />
            {movie.description}
          </p>

       
          <div className="d-flex justify-content-between">
            
            <button 
              className="btn btn-outline-info"
              onClick={() => navigate("/")}
            >
               Back
            </button>

            <button 
              className="btn btn-outline-danger"
              onClick={() => {
                const updated = movies.filter(m => m.id != id)
                localStorage.setItem("moviesData", JSON.stringify(updated))
                navigate("/")
              }}
            >
              Delete
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default MovieDetails