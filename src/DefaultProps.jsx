import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props){
        super(props)
    }
    static defaultProps={
        email:"princebabu432@gmail.com",
        gender:"M"
    }
    render(){
        console.log(this.props);
        return <div>
            {this.props.gender} <br />
            {this.props.mobileNo}
        </div>
    }
}