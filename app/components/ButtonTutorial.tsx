import { Button } from "react-native";

const ButtonTutorial = () => {
    return (
        <Button 
            title="Press" 
            onPress={()=>console.log("Button Pressed!!!")}
            color={"midnightblue"}
            disabled={false}
        />
    )   
}

export default ButtonTutorial