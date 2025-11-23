import { Link } from "react-router-dom";
function Mycart(){

    return(
        <>
        <h2>My Card</h2>
        <ul>
         <li>Fruits</li>   
            <ol id="list">
            <li>Apple ₹199 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Banana ₹51 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Mango ₹149 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Orange ₹79 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Grapes ₹139 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>PineApple ₹109<span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Cherry ₹439 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Guava ₹79 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Avacado ₹299 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Dragon ₹349 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Watermelon ₹99 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Kiwi ₹119 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            <li>Pomogranate ₹199 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            </ol>
            <li>Vegetables</li>
            <ol>
                 <li>Carrot ₹109 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Beans ₹79 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Beetroot ₹119 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Tomato ₹39 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Onion ₹89 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Potato ₹69 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Chilli ₹51 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>DrumStick ₹69 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Mushroom ₹199 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>Cabbage ₹21 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>BottleGaurd ₹31 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                 <li>CauliFlower ₹51 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
            </ol>
            <li>Non-Veg</li>
            <ol>
                <li>Chicken ₹191 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Mutton ₹751 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Fish ₹201 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Eggs ₹31 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Prawns ₹951 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Beef ₹541 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Pork ₹181 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                <li>Crab ₹141 <span class="link"><Link to="/order" style={{textDecoration: 'none'}}>Pay</Link></span></li>
                
            </ol>
        </ul>
        </>
    );
}
export default Mycart;