
import { Link } from 'react-router-dom';

function Navbar(){
    return(
     <nav>
            <p class="p"><Link to="/home" style={{textDecoration: 'none'}}>Home</Link></p>
            <p class="p"><Link to="/about" style={{textDecoration: 'none'}}>Vegetables</Link></p>
            <p class="p"><Link to="/component" style={{textDecoration: 'none'}}>Fruits</Link></p>
            <p class="p"><Link to="/nonveg" style={{textDecoration: 'none'}}>NonVeg</Link></p>
            <p class="p"><Link to="/mycart" style={{textDecoration: 'none'}}>MyCart</Link></p>
     </nav>
    );
}
export default Navbar;