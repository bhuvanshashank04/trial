function OrderSection({ epicBucket,
    goldBurger,
    boxMeals,
    varietyBucket,
    veg,
    whiteChickenBucket,
    burger,
    specials,
    riceBowl,
    beverages,
    fingerLick }) {
    return <>

        <section class="menu-section">
            <h2 class="title">BROWSE MENU CATEGORIES</h2>

            <div class="menu-grid">

                <div class="card big">
                    <img src={epicBucket} alt="" />
                    <p>EPIC BUCKET OF THE DAY</p>
                </div>

                <div class="card">
                    <img src={goldBurger} alt="" />
                    <p>GOLD EDITION</p>
                </div>

                <div class="card">
                    <img src={boxMeals} alt="" />
                    <p>BOX MEALS</p>
                </div>

                <div class="card">
                    <img src={varietyBucket} alt="" />
                    <p>VARIETY BUCKETS</p>
                </div>

                <div class="card">
                    <img src={veg} alt="" />
                    <p>VEG</p>
                </div>

                <div class="card">
                    <img src={whiteChickenBucket} alt="" />
                    <p>CHICKEN BUCKETS</p>
                </div>

                <div class="card">
                    <img src={burger} alt="" />
                    <p>BURGERS</p>
                </div>

                <div class="card">
                    <img src={specials} alt="" />
                    <p>SNACKS</p>
                </div>

                <div class="card">
                    <img src={riceBowl} alt="" />
                    <p>RICE BOWLZ</p>
                </div>

                <div class="card">
                    <img src={beverages} alt="" />
                    <p>BEVERAGE & DESSERTS</p>
                </div>

                <div class="card text-card">
                    <img src={fingerLick} alt="" />
                </div>

            </div>
        </section>



    </>
}
export default OrderSection;