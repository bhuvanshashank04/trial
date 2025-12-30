import Maping from "./Maping";
import Menu from "./Menu";
import Offers from "./Offers";
import Foot from "./Foot";
import DefaultProps from "./DefaultProps";
function App() {
    return <>
        <Maping />
        <Menu />
        <Offers />
        <Foot />
        <DefaultProps mobileNo={8143073335} username={"prince_babu"}></DefaultProps>
    </>
};
export default App;