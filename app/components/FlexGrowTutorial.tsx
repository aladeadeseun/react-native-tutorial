//The alignContent property aligns lines of content along the cross axis

import { StyleSheet, View } from "react-native"
import Box from "./Box"

//flexGrow determine how much space an item should occupy inside a flex container when there is extra space available
//The flexGrow factor is always relative to other items within the container
//Main axis <-> From Top to Bottom
//Cross axis <-> From Left to Right

//When flex is set to a positive number, it is equivalent to setting flexGrow with the same positive number
//flex also implicitly sets flexShrink to 1 and flexBasis to 0
export default function FlexGrowTutorial(){
    return (
            <View style={styles.container}>
                <Box style={[{backgroundColor:"#8e9b00"}, styles.box, styles.offset]}>Box 1</Box>
                <Box style={[{backgroundColor:"#b65d1f"}, styles.box]}>Box 2</Box>
                <Box style={[{backgroundColor:"#1c4c56"}, styles.box]}>Box 3</Box>
                <Box style={[{backgroundColor:"#ab9156"}, styles.box, styles.offset2]}>Box 4</Box>
                <Box style={[{backgroundColor:"#6b0308"}, styles.box]}>Box 5</Box>
                <Box style={[{backgroundColor:"#1c4c56"}, styles.box]}>Box 6</Box>
                <Box style={[{backgroundColor:"#b95f21"}, styles.box]}>Box 7</Box>
            </View>
        )
}

const styles = StyleSheet.create({
    container:{
        borderWidth:6,
        borderColor:"red",
        flex:1,
    },
    box:{
        width:100,
        height:100
    },
    offset:{
        top:75,left:75
    },
    offset2:{
        top:100, left:100, 
        position:"absolute"
    }
})