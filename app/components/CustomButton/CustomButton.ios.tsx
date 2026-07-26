import { Pressable, Text } from "react-native"

type Props = {
    onPress:()=>void, title:string
}
const CustomButton = ({onPress, title}: Props) => {
    return (
        <Pressable
            onPress={onPress}
            style={{
                justifyContent:"center",
                alignItems:"center",
                backgroundColor:"lightblue",
                borderRadius:20,
                padding:10
            }}
        >
            <Text style={{color:"purple", fontSize:18}}>{title}</Text>
        </Pressable>
    )
}

export default CustomButton