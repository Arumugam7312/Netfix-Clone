import './TitleCard.css' 
import card_data from '../../assets/cards/Cards_data.js'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom';




const TitleCard = ({title, category}) => {

const [apidata, setApiData] = useState([]);
const cardsRef = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5YmU2NTBhZjk1Y2I2YTNlZTEzMDZhNzI3NmFjMGMxNyIsIm5iZiI6MTc0NzQ4ODEzOS4zOTYsInN1YiI6IjY4Mjg4ZDhiY2MxZDY1Nzc3ZDhiZmVhYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.oTXknn3LYITMEjOFMW3Ki8yLzYS_Byd7QonApBBsZ3Y'
  }
};




const handleWheel = (event) => {
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}


useEffect(() => {


   fetch(`https://api.themoviedb.org/3/movie/${category?category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('weel', handleWheel);
},[])


  return (
    <div className="title-cards">
      <h2>{title?title:"Popular on Netfix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apidata.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path}  />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}
export default TitleCard