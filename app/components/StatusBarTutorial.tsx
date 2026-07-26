import { useState } from "react";
import { Button, StatusBar, View } from "react-native";

/**
 * 
 * The status bar is the zone, typically at the top of the screen, that displays the current time, 
 * WiFi and network information, battery level other status icons
 */
export default function StatusBarTutorial(){
    const [hideStatusBar, setHideStatusBar] = useState<boolean>(false)
    return (
        <View>
            <StatusBar 
                //Specific to android
                backgroundColor={"green"}
                //change text color of the status bar
                barStyle={"dark-content"}
                //You can add hidden prop to hide the status bar
                hidden={hideStatusBar}
            />
            <Button 
                title={hideStatusBar ? "Show Status Bar" : "Hide Status Bar"} 
                onPress={() => setHideStatusBar(prev=>!prev)}
            />
        </View>
    )
}