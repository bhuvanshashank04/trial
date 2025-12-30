function Cards({ src1, src2, src3, link1, link2, link3 }) {
    return <>
        <nav>
            <div className="navContainer1">
                <img src={src1} alt="logo" />
                <a href="">{link1}</a>
                <a href="">{link2}</a>
            </div>
            <div className="navContainer">
                <a href="a">
                    <img src={src2} alt="signin" />{link3}
                </a>
                <img src={src3} alt="bucket" />
            </div>
        </nav>

        <div className="startOrder">
            <span>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</span>
            <button>Start Order</button>
        </div>


        


        {/* <section>
            <div id="images">
                <img src={src}  />
            </div>
            <p>{title1}</p>
            <p>{title2}</p>
            <p>{title3}</p>
            <button>{btn}</button>
        </section> */}
    </>
}
export default Cards