import { useState,useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';
import {Link} from 'react-router-dom'


let GetMovie=()=>{
   
   let [movie,setMovies]=useState([]);
   useEffect(()=>{
    fetch("https://api.themoviedb.org/3/trending/all/day?&api_key=43d06984af2fec79e1ef5baa3b7a851a&language=en-US")
    .then(res=>res.json())
    .then(data=>setMovies(data.results))
    .catch(err=>console.log(err));
   },[])
    console.log(movie);

    let [search,setSearch]=useState("");
    let [searchMovie,setSearchMovie]=useState([]);

    function getMovie(){
      
        fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=43d06984af2fec79e1ef5baa3b7a851a`)
        .then(res=>res.json())
        .then(data=>setSearchMovie(data.results))
        .catch(err=>console.log(err))
      
    }

    let navigate = useNavigate();

    
  return(
    <div>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              onChange={e=>setSearch(e.target.value)}

            />
           <Nav.Link href="#cardContainer"> <Button variant="outline-success" onClick={getMovie}>Search</Button></Nav.Link>
          </Form>

        </Navbar.Collapse>1
      </Container>
    </Navbar>
    <Carousel>
                
                   {movie.map(res=>{
                     return (
                     <div>
                     <img src={`https://image.tmdb.org/t/p/w780${res.backdrop_path}`} />
                     <p className="legend">{res.overview}</p>
                     </div>
                     )
                   })}              
    </Carousel>

    <div id="cardContainer" className="d-flex flex-wrap gap-4 justify-content-center">
      {searchMovie.map(res=>(
        <Card style={{ width: '18rem' }}>
         <Card.Img variant="top" src={`https://image.tmdb.org/t/p/w780${res.backdrop_path}`} />
         <Card.Body>
        <Card.Title>{res.title}</Card.Title>
        <Card.Text>
         {res.overview}
        </Card.Text>
        <Link to="/movie" state={res}>
        <Button variant="primary" >More Details</Button>
        </Link>
        {/* <Button variant="primary" onClick={()=>navigate("/movie",{state:res})}>More Details</Button> */}
      </Card.Body>
      </Card>
      ))}    
    </div>
    </div>
    )
}
export default GetMovie