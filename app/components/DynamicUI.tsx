import { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

export default function DynamicUI(){

    const [size, setSize] = useState<{height:number, width:number}>({
        width:Dimensions.get("window").width,
        height:Dimensions.get("window").height
    })

    useEffect(function(){
        const subscription = Dimensions.addEventListener("change", ({window})=>{
            setSize({ height:window.height, width:window.width })
        })

        return () => subscription?.remove()
    }, [])

    console.log(size)

    return (
        <View style={[
            styles.container, 
                {width:size.width > 500 ? "70%" : "90%", height:size.height > 600 ? "60%" : "90%"}
            ]}
        >
            <View style={styles.box}>
                <Text style={{fontSize: size.width > 500 ? 50 : 24}}>Welcome</Text>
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