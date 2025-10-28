import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
 
const Player = () => {


  const {id} = useParams();

  const navicate = useNavigate();


  const [apiData, setApiData] = useState({
    name : "",
    key : "",
    published_at : "",
    type : ""
  });

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5YmU2NTBhZjk1Y2I2YTNlZTEzMDZhNzI3NmFjMGMxNyIsIm5iZiI6MTc0NzQ4ODEzOS4zOTYsInN1YiI6IjY4Mjg4ZDhiY2MxZDY1Nzc3ZDhiZmVhYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.oTXknn3LYITMEjOFMW3Ki8yLzYS_Byd7QonApBBsZ3Y'
  }
};

useEffect(() => {
  
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])





  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={() => {navicate(-2)}} />
      <iframe width='90%' height='90%'
      src={`https://www.youtube.com/embed/${apiData.key}`}
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
      <p>{apiData.published_at.slice(0,10)}</p>
      <p>{apiData.name}</p>
      <p>{apiData.type}</p>
      </div>
    </div>
  )
}
export default Player