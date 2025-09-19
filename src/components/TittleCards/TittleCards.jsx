import React, { useEffect, useRef, useState } from 'react'
import './TittleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import{Link} from 'react-router-dom'



const TittleCards = ({tittle,category}) => {

  const [apiData,setApiData]=useState([]);
  const cardsRef  = useRef();


const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5ZGM2NDIyMDhmMjdmYWNhZTkyZDcxMjZmNGI5YThmNCIsIm5iZiI6MTc1ODE4NzkxMS40MzYsInN1YiI6IjY4Y2JkMTg3N2VhYjQ0YWFmZmJkMGI2NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.6qEw-Xx6cecy6MvePZUG1caJjNwBJT3uyG-jY0O81OU'
  }
};


const handleWheel = (event)=> {
event.preventDefault();
cardsRef.current.scrollLeft += event.deltaY;
}
useEffect(() => {
fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

cardsRef.current.addEventListener('wheel', handleWheel);
}, [])
return (
    <div className='tittlecards'>
      <h2>{tittle?tittle:"popular in netfilix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>{
          return <Link to={`/player/${card.id}`}className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>

    </div>
  )
}

export default TittleCards