//The alignContent property aligns lines of content along the cross axis

import { StyleSheet, View } from "react-native"
import Box from "./Box"

//flexShrink determine how children within a container shrink along the main axis when their combined size exceeds
//the container's size
//Main axis <-> From Top to Bottom
//Cross axis <-> From Left to Right
export default function FlexShrinkTutorial(){
    return (
            <View style={styles.container}>
                <Box style={{backgroundColor:"#8e9b00", flexShrink:1}}>Box 1 Shrink</Box>
                <Box style={{backgroundColor:"#b65d1f", flexShrink:2}}>Box 2 Shrink</Box>
                {/* <Box style={{backgroundColor:"#1c4c56"}}>Box 3</Box>
                <Box style={{backgroundColor:"#ab9156"}}>Box 4</Box>
                <Box style={{backgroundColor:"#6b0308"}}>Box 5</Box>
                <Box style={{backgroundColor:"#1c4c56"}}>Box 6</Box>
                <Box style={{backgroundColor:"#b95f21"}}>Box 7</Box> */}
            </View>
        )
}

const styles = StyleSheet.create({
    container:{
        marginTop:64,
        borderWidth:6,
        borderColor:"red",
        flex:1,
        flexDirection:"row",
        alignItems:"flex-start",
        width:300
    }
})