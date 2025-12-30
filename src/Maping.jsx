import Card from "./CardComponent/Card";
import {Naviteams} from "./Script.Js";
function Maping() {
    return <>
        {Naviteams.map(nav => (
            <Card src1={nav.navimg}
                src2={nav.navimg2}
                src3={nav.navimg3}
                link1={nav.navlinks1}
                link2={nav.navlinks2}
                link3={nav.navlinks3} />
        ))};
    </>
}
export default Maping