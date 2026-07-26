import { Image, View } from "react-native";

const ImageTutorial = () => {
    //It's mandatory to add width and height for image
  return (
    <View>
    {/* I’d use the require(...) version for local React Native images—it is simple and works reliably with Expo. */}
        <Image
            source={require("@/assets/images/iced-coffee.png")}
            style={{ width: 300, height: 300 }}
        />
        <Image
            source={{
                uri:"https://picsum.photos/id/1/200/300"
            }}
            style={{ width: 300, height: 300 }}
        />
    </View>
  );
}

export default ImageTutorial