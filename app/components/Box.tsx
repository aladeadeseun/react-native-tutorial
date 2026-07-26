import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
    children:ReactNode, 
    style:any
}

export default function Box({children, style}: Props){
    return (
        <View style={[styles.box, style]}>
            <Text style={styles.text}>
                {children}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    box:{
        backgroundColor:"#fff",
        padding:20,
    },
    text:{
        fontSize:24,
        fontWeight:"bold",
        textAlign:"center",
        color:"#fff"
    }
})