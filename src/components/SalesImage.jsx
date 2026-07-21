import sales from "../assets/images/sales-img.jpg"
function SalesImage() {
    return (
        <>
            <div className="sale-img">
                <img src={sales} alt="sale"></img>
                    <div className="sale-img__offer">
                        <h2>Udemy Flash sale! 24 hours to save</h2>
                        <p>Get the top courses for just 499/-</p>
                    </div>
            </div>
        </>
    )
}
export default SalesImage;