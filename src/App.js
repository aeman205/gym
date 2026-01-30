
import HomePage from "./Pages/HomePage";
import ProductPage from './Pages/ProductPage';
import ContactPage from './Pages/ContactPage';
import AboutPage from './Pages/AboutPage'

import { BrowserRouter, Route, Routes} from "react-router-dom";

function App(){
    return (
        <> 
        <BrowserRouter>

        <Routes>


        <Route path="/" element={<HomePage/>}/>
        <Route path="/product"  element={<ProductPage/>}   />
        <Route path="/contact" element={<ContactPage/>}/>
        <Route path="/about" element={<AboutPage/>}/>

        </Routes>

        </BrowserRouter>

        </>
    );
}



export default App;