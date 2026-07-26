import CustomButton from "@/app/components/CustomButton/CustomButton";
import { Platform, StyleSheet, Text, View } from "react-native";

//React Native offers two approaches for organizing and seperating plateform-specific code
//Platform module
//Platform-specific file extensions
export default function PlateformSpecificCode(){
    return (    
        <View style={[styles.container]}>
            <View style={styles.box}>
                <Text style={[styles.text]}>Welcome</Text>
                <CustomButton onPress={()=>alert("I was pressed")} title="Press me"/>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    safeContainer:{
        flex:1,
        backgroundColor:"plum"
    },
    container:{
        flex:1,
        backgroundColor:"plum",
        padding: Platform.OS === "android" ? 10 : 0
    },
    box:{
        padding:20,
    },
    text:{
        ...Platform.select({
            ios:{
                color:"purple",
                fontSize: 24,
                fontStyle:"italic",
            },
            android:{
                color:"red",
                fontSize: 30
            }
        }),
        fontWeight:"bold",
        textAlign:"center"
    }
})