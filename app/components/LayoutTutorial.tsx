import { Text, View } from "react-native";

export default function LayoutTutorail(){
    return (
        //This is the flex container
        <View style={{flexDirection:"row"}}>
            {/* This is the flex Item */}
            <View>
                <Text>Item 1</Text>
            </View>
            <View>
                <Text>Item 2</Text>
            </View>
            <View>
                <Text>Item 3</Text>
            </View>
        </View>
    )
}
