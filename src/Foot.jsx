import Footer from "./CardComponent/Footer";
import { Naviteams } from "./Script.Js";
export default function Foot() {
    return <>
        {Naviteams.map(nav => (
            <Footer f1={nav.navimg3} />
        ))}
    </>
}