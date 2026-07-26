import { Text } from "react-native";

export default function TextTutorial(){
    //Every text within a view must be wrapped in a text components
    //Text Component can be nested nested in another text components
    return (
        <Text>
            <Text style={{color:"#fff", fontWeight:"bold"}}>Hello</Text> World
        </Text>
    )
}