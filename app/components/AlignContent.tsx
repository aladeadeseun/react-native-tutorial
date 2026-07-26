//The alignContent property aligns lines of content along the cross axis

import { StyleSheet, View } from "react-native"
import Box from "./Box"

//Similar to how the alignItems property aligns individual items along the cross axis

//A very important condition is that multipel columns or rows must exist within the container
export default function AlignContent(){
    return (
            <View style={styles.container}>
                <Box style={{backgroundColor:"#8e9b00", width:50, height:50}}>Box 1</Box>
                <Box style={{backgroundColor:"#b65d1f", width:50, height:50 }}>Box 2</Box>
                <Box style={{backgroundColor:"#1c4c56", width:50, height:50}}>Box 3</Box>
                <Box style={{backgroundColor:"#ab9156", width:50, height:50}}>Box 4</Box>
                <Box style={{backgroundColor:"#6b0308", width:50, height:50}}>Box 5</Box>
                <Box style={{backgroundColor:"#1c4c56", width:50, height:50}}>Box 6</Box>
                <Box style={{backgroundColor:"#b95f21", width:50, height:50}}>Box 7</Box>
            </View>
        )
}

const styles = StyleSheet.create({
    container:{
        marginTop:64,
        borderWidth:6,
        borderColor:"red",
        alignContent:"space-around",
        //flex:1,
        height:300,
        flexWrap:"wrap"
    }
})