import { useState } from "react";
import { Button, Modal, Text, View } from "react-native";

export default function ModalTutorial(){
    
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false)

    return (
        <>
            <Button
                title="Press" 
                onPress={()=>setIsModalVisible(true)}
                color={"midnightblue"}
            />
            <Modal 
                visible={isModalVisible}
                //Allow closing of modal when user click back button
                onRequestClose={() => setIsModalVisible(false)}
                //The modal will slide in from the bottom and slide down from the top
                animationType="slide"
                //animationType="fade"

                //This only affect IOS device and not android
                //presentationStyle="fullScreen"
                //presentationStyle="formSheet"
                presentationStyle="pageSheet"
            >
                <View style={{flex:1, backgroundColor:"lightblue", padding:30}}>
                    <Text>
                        Modal Content
                    </Text>
                    <Button title="Close"  color={"midnightblue"} onPress={() =>setIsModalVisible(false) }/>
                </View>
            </Modal>
        </>
    )
}