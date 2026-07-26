import { StyleSheet, View } from "react-native"
import Box from "./Box"

//alignItems is applied to the container and controls the aliugnment of all items within it

//alignSelf is applied to individual items, allowing us to control the alignment of each item independently

//the default value of alignself is auto and inherit from parent container
export default function AlignSelf(){
    return (
        <View style={styles.container}>
            <Box style={{backgroundColor:"#8e9b00", alignSelf:"flex-start"}}>Box 1</Box>
            <Box style={{backgroundColor:"#b65d1f", alignSelf:"flex-end"}}>Box 2</Box>
            <Box style={{backgroundColor:"#1c4c56", alignSelf:"center"}}>Box 3</Box>
            <Box style={{backgroundColor:"#ab9156", alignSelf:"stretch"}}>Box 4</Box>
            <Box style={{backgroundColor:"#6b0308"}}>Box 5</Box>
            <Box style={{backgroundColor:"#1c4c56"}}>Box 6</Box>
            <Box style={{backgroundColor:"#b95f21"}}>Box 7</Box>
        </View>
    )
}

//This style can only be used within the file where they are created unless you create global style and export it
const styles = StyleSheet.create({
    container:{
        marginTop:64,
        borderWidth:6,
        borderColor:"red",
        flex:1,
        alignItems:"flex-end"
    }
})