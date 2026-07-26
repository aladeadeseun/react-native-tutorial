//Alert launches an alert dialog with specified title and message

import { Alert, Button, View } from "react-native";

//Optionally, you can also specify a list of buttons
export default function AlertTutorial(){
    return (
        <View >
            <Button title="Alert" onPress={() => Alert.alert("Invalid data!")}/>
            <Button title="Alert2" onPress={() => Alert.alert("Invalid data!", "Date of birth incorrect!")}/>
            {/* The third argument is number of button that can be specified max of 3 for android and unlimited for IOS */}
            <Button title="Alert3" 
                onPress={() => Alert.alert("Invalid data!", "Date of birth incorrect!", [
                    {
                        text:"Cancel", 
                        onPress: () => console.log("I was cancelled")
                    },
                    {
                        text:"OK", 
                        onPress: () => console.log("Ok pressed")
                    }
                ])}
            />
        </View>
    )
}