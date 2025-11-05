import {  useLocation } from "react-router-dom"
import {useState} from 'react'
import YouTube from 'react-youtube';
let SpecificMovie=()=>{
    let location=useLocation();
    let [trailer,setTrailer]=useState();
    function getTrailer(id){
      return (
       fetch(`http://api.themoviedb.org/3/movie/${id}/videos?api_key=43d06984af2fec79e1ef5baa3b7a851a`)
       .then(res=>res.json())
       .then(data=>setTrailer(data.results[0].key)) 
      )
    }
    const opts = {
      height: '390',
      width: '640',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };
    return(
    <>
    <h1>{location.state.title || location.state.name}</h1>
    <p>{location.state.overview}</p>
    <img src={`https://image.tmdb.org/t/p/w780${location.state.backdrop_path}`} alt="movie" />
    <br />
    <button onClick={()=> getTrailer(location.state.id)}>play Trailer</button>
    {trailer && <YouTube videoId={trailer} opts={opts}/>}
    </>
    )
}
export default SpecificMovie