import { StyleSheet, Text, View } from "react-native";


export default function StyleSheetApiTutorial(){
    return (
        <View style={styles.container}>
            {/* The last style in the array take precendence */}
            <View style={[styles.box, styles.lightBlueBox]}>
                <Text>
                    Lightblue Box
                </Text>
            </View>
            <View style={[styles.box, styles.lightGreenBox]}>
                <Text>
                    Lightgreen Box
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
	container:{
		flex:1,
		backgroundColor:"plum",
		padding:60
	},
    box:{
        width:100,
        height:100,
        padding:10
    },
    lightBlueBox:{
        backgroundColor:"lightblue",
    },
    lightGreenBox:{
        backgroundColor:"lightgreen",
    }
})