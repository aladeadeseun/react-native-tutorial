import { ImageBackground, Text } from "react-native";

const BackgroundImageTutorial = () => {
    return (
        <ImageBackground
            source={require("@/assets/images/iced-coffee.png")}
            style={{ width: "100%", height: "100%" }}
        >
            <Text>
                Image Text
            </Text>
        </ImageBackground>
    )
}

export default BackgroundImageTutorial