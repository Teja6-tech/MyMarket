import { Link } from 'react-router-dom';
function Home(){
    return(
        <>
        <h1 id="h1">Welcome to <span><big>M</big>y</span><span><big>M</big>arket</span></h1> 
       <h1 class="h1">MM Fruits</h1>
       <h1 class="h1">MM Vegetables</h1>
       <h1 class="h1">MM Non-Veg</h1>
      <footer>
         <div id = "fo">
          <p class="h"><Link to="/aboutus" style={{textDecoration: 'none'}}>AboutUs</Link></p>
          <p class="h"><Link to="/contact" style={{textDecoration: 'none'}}>Contact</Link></p>
          </div>
          <h1>Thank You...!</h1>
      </footer>
        </>
    );
}
export default Home;