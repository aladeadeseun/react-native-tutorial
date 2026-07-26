import { StyleSheet, View } from "react-native"
import Box from "./Box"

export default function FlexAlignment(){
    return (
        <View style={styles.container}>
            <Box style={{backgroundColor:"#8e9b00", paddingVertical:100}}>Box 1</Box>
            <Box style={{backgroundColor:"#b65d1f"}}>Box 2</Box>
            <Box style={{backgroundColor:"#1c4c56"}}>Box 3</Box>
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
        justifyContent:"center",
        alignItems:"baseline",
        flexDirection:"row",
    }
})