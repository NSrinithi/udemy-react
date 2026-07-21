import c1 from "../assets/images/c1.jpg";
import c2 from "../assets/images/c2.jpg";
import c3 from "../assets/images/c3.jpg";
import c4 from "../assets/images/c4.jpg";
function Recommended() {
    return(
        <>
        <div className="recommended">
            <h1>Recommended for you</h1>
            <p>Pick the best fit</p>
            <div className="container">
                <div className="card">
                    <img src={c1} alt="Python"></img>
                        <p className="card__title">2023 Python data visualisation masterclass</p>
                        <p>Collee</p>
                        <p>4.8 ⭐⭐⭐⭐</p>
                        <p>₹499</p>
                </div>
                <div className="card">
                    <img src={c2} alt="Python"></img>
                        <p className="card__title">Web development</p>
                        <p>Collee</p>
                        <p>4.8 ⭐⭐⭐</p>
                        <p>₹499 <del>1999</del></p>
                </div>
                <div className="card">
                    <img src={c3} alt="Python"></img>
                        <p className="card__title">React Course</p>
                        <p>Collee</p>
                        <p>3.5 ⭐⭐</p>
                        <p>₹499</p>
                </div>
                <div className="card">
                    <img src={c4} alt="Python"></img>
                        <p className="card__title">Basic to Advanced Coding</p>
                        <p>Collee</p>
                        <p>4.7 ⭐⭐⭐</p>
                        <p>₹499 <del>1457</del></p>
                </div>
            </div>
        </div>
    </>
    )
}
export default Recommended;