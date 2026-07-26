import { StyleSheet, Text, View } from "react-native"

export default function BoxModelTutorial(){
    return (
            <View style={styles.container}>
                <View style={[styles.darkMode]}>
                    {/* No inheritance between parent and child */}
                    <Text style={[styles.darkModeText]}>
                        Hello 
                        <Text style={[styles.boldText]}>
                            There
                        </Text>
                    </Text>
                </View>
                {/* The last style in the array take precendence */}
                {/*Shadow does not apply to android */}
                <View style={[styles.box, styles.lightBlueBox, styles.boxShadow]}>
                    {/**Shadow Only Apply to IOS use android shadow for android */}
                    <Text style={{borderStyle:"solid", borderRadius:5}}>
                        Lightblue Box
                    </Text>
                </View>
                <View style={[styles.box, styles.lightGreenBox, styles.androidShadow]}>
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
    darkMode:{
        backgroundColor:"black",
    },
    darkModeText:{
        color:"#fff"
    },
    boldText:{
        fontWeight:"bold"
    },
    box:{
        width:250,
        height:250,
        paddingHorizontal:20,
        paddingVertical:20,
        marginVertical:20,
        borderWidth:2,
        borderColor:"purple",
    },
    lightBlueBox:{
        backgroundColor:"lightblue",
    },
    lightGreenBox:{
        backgroundColor:"lightgreen",
    },
    boxShadow:{
        shadowColor:"blue",
        shadowOffset:{
            width:6,
            height:6,
        },
        shadowOpacity:0.9,
        shadowRadius:4
    },
    androidShadow:{
        elevation:15
    }
})