import { useState } from "react";
import { ActivityIndicator, Button, View } from "react-native";

export default function ActivityIndicatorTutorial(){
    
    const [hideAnimation, setHideAnimation] = useState<boolean>(true)

    return (
        <View style={{display:"flex", flexDirection:"column", gap:10}}>
            <ActivityIndicator/>
            <ActivityIndicator size="large" color={"green"}/>
            <ActivityIndicator size="large" color={"green"} animating={hideAnimation}/>
            <Button 
                title={hideAnimation ? "Hide Activity Indicator" : "Show Activity Indicator"} 
                onPress={() => setHideAnimation(prev=>!prev)}
            />
        </View>
    )
}