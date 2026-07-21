import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import SalesImage from "./components/SalesImage";
import Recommended from "./components/Recommended";
import Topics from "./components/Topics";
import Footer from "./components/Footer";
import "./style.css"
function App(){
  return(
    <>
    <Navbar />
    <Categories />
    <SalesImage />
    <Recommended />
    <Topics />
    <Recommended />
    <Footer />
    </>
  )
}
export default App;