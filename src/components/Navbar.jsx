import '@fortawesome/fontawesome-free/css/all.min.css';
function Navbar() {
    return (
        <>
            <div className="navBar">
                <div className="navBar-s1">
                    <h1 className="navBar-s1__title">Udemy</h1>
                </div>
                <div className="navBar-s2">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder="Search for anything here.Tech,Business..."></input>
                </div>
                <div className="navBar-s3">
                    <a href="#">Courses</a>
                    <div className="mylearning">
                        <a href="#">My Learning</a>
                        <div className="mylearning__popup">
                            <p>You did not purchase any course yet.</p>
                        </div>
                    </div>
                    <a href="#"><i className="fa-solid fa-cart-arrow-down"></i></a>
                    <a href="#"><i className="fa-solid fa-bell"></i></a>
                    <a href="#"><i className="fa-solid fa-circle-user"></i></a>

                </div>
                <div className="navBar-s4">
                    <i className="fa-solid fa-bars"></i>
                </div>
            </div>
        </>
    )
}
export default Navbar;