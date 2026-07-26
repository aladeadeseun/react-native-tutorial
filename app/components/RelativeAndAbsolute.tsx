//The alignContent property aligns lines of content along the cross axis

import { StyleSheet, View } from "react-native"
import Box from "./Box"

//The layouts are based on the position property, which defines how an element 
// is positioned within its parent container
export default function RelativeAndAbsolute(){
    return (
            <View style={styles.container}>
                <Box style={{backgroundColor:"#8e9b00"}}>Box 1</Box>
                <Box style={{backgroundColor:"#b65d1f"}}>Box 2</Box>
                <Box style={{backgroundColor:"#1c4c56"}}>Box 3</Box>
                <Box style={{backgroundColor:"#ab9156"}}>Box 4</Box>
                <Box style={{backgroundColor:"#6b0308", flexGrow:1}}>Box 5</Box>
                <Box style={{backgroundColor:"#1c4c56", flexGrow:3}}>Box 6</Box>
                <Box style={{backgroundColor:"#b95f21"}}>Box 7</Box>
            </View>
        )
}

const styles = StyleSheet.create({
    container:{
        borderWidth:6,
        borderColor:"red",
        flex:1,
    }
})