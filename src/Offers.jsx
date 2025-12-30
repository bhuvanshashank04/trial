import Scroll from "./CardComponent/Scroll";
import { CardImages } from "./Script.Js";
export default function Offers() {
    return <>
        {CardImages.map(imgs => (
            <Scroll source11={imgs.card1}
                source12={imgs.card2}
                source13={imgs.card3}
                source14={imgs.card4}
                source15={imgs.card5}
                source16={imgs.card6}
                source18={imgs.card8}
                source19={imgs.card9}
                source20={imgs.card10}
            />
        ))}
    </>
}