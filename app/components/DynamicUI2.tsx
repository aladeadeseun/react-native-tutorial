import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

export default function DynamicUI2(){

    const {width, height} = useWindowDimensions()

    return (
        <View style={[
            styles.container, 
                {width: width > 500 ? "70%" : "90%", height:height > 600 ? "60%" : "90%"}
            ]}
        >
            <View style={styles.box}>
                <Text style={{fontSize: width > 500 ? 50 : 24}}>Welcome</Text>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"plum",
        alignItems:"center",
        justifyContent:"center",
    },
    box:{
        backgroundColor:"lightblue", 
        alignItems:"center", 
        justifyContent:"center"
    },
})