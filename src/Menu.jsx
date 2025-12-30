import OrderSection from "./CardComponent/OrderSection";
import { OrderImages } from "./Script.Js";

function Menu() {
    return <>
        {OrderImages.map(ord => (
            <OrderSection
                epicBucket={ord.img1}
                goldBurger={ord.img2}
                boxMeals={ord.img3}
                varietyBucket={ord.img4}
                veg={ord.img5}
                whiteChickenBucket={ord.img6}
                burger={ord.img7}
                specials={ord.img8}
                riceBowl={ord.img9}
                beverages={ord.img10}
                fingerLick={ord.img11}
            />
        ))}
    </>
}
export default Menu;