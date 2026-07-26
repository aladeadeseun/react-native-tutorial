import { Button, Image, Pressable, Text } from "react-native";

/**
 * 
 * You can create a custom button using Pressable
 * You can create a custom button using Pressable
 * 
 * onPressIn is called when a press is activated
 * OnLongPress is triggered when a press is held for longer than 500 milliseconds
 * onPressOut is called when the press gesture is deactivated.
 */

const PressableTutorial = () => {
    return (
        <>
            <Button 
                title="Press" 
                onPress={()=>console.log("Button Pressed!!!")}
                color={"midnightblue"}
                disabled={false}
            />

            <Pressable 
                onPress={() => console.log("Image Pressed")}
                onPressIn={() => console.log("onPressIn activated")}
                onPressOut={() => console.log("onPressOut activated")}
                onLongPress={() => console.log("onLongPress activated")}
            >
                <Image
                    source={require("@/assets/images/iced-coffee.png")}
                    style={{ width: 300, height: 300 }}
                />
            </Pressable>

            <Pressable onPress={() => console.log("Text Pressed")}>
                <Text>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae fugit commodi soluta, similique quas pariatur ad animi necessitatibus voluptas perspiciatis ea, incidunt sint, vero repudiandae nesciunt? Nesciunt suscipit in minus!
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda sequi quo magnam debitis quisquam veritatis odio consequatur distinctio, consectetur cum dolore ipsa perferendis eligendi, illo quidem eaque? Aliquid, minima unde!
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit tempora iste pariatur deleniti eius numquam, rem doloremque accusantium et corrupti. Reprehenderit vel laudantium obcaecati molestias at atque, perspiciatis quibusdam inventore?
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolorem alias animi laboriosam voluptates ducimus labore nam ratione nostrum, cum quos repudiandae maxime obcaecati magnam nobis illum illo ex laborum.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus officia aliquid sequi voluptas reiciendis iure eius omnis? At, iusto sequi sunt odit tempore pariatur, saepe distinctio ipsa eum harum eveniet!
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae optio dolor, perferendis sapiente quisquam magnam obcaecati velit in, aut magni provident porro aliquid tempore dolorum! Nobis consequuntur doloremque tenetur similique?
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquid facere voluptates accusantium illo id odit, ratione reprehenderit in nisi placeat repudiandae vitae, commodi explicabo repellendus officia velit, repellat sequi veniam.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium nostrum perferendis sit iusto distinctio autem. Molestiae dicta magnam sunt, neque aliquam beatae suscipit error harum itaque, doloribus, dolorem maxime excepturi.
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur saepe in quod, eius soluta labore adipisci veritatis libero commodi maiores velit, facere perspiciatis aperiam! Minima voluptatibus iure illum facere distinctio.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus quos enim ab veritatis inventore id, obcaecati atque aspernatur at molestias. Eligendi sed cupiditate perferendis voluptatum omnis praesentium rem doloremque ex!
                </Text>
            </Pressable>
        </>
    )   
}

export default PressableTutorial