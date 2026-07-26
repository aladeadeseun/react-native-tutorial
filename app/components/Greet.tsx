import { Text, View } from "react-native"

type Props = { name: string }
export default function Greet({name}:Props){
    return (
        <View>
            <Text>Hello, {name}</Text>
        </View>
    )
}