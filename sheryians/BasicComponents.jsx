import { Alert, Button, Image, Pressable, StyleSheet, Text, TouchableHighlight, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const BasicComponents = () => {

// this load on every time when we refresh the screen bad practice it is 
    // const javascriptObjStyling = {
    //     container: {
    //         flex: 1,
    //         backgroundColor: "red",
    //         paddingHorizontal: 30,
    //         alignItems: "center",
    //         justifyContent: "center",
    //         gap: 20,

    //     },
    // }


    return (

        //this causing issue cause it is hiding behind the cam. 
        //  <View style={styles.container}>
        //         <Text>
        //             my name is jahan sikander 
        //         </Text>
        //     </View>





        //fixed the messed up view 
        <SafeAreaView style={styles.container}>
            <Text>
                my name is jahan sikander
            </Text>

            <Button title="press me" onPress={() => {
                Alert.alert("I am pressed")
            }} />


            {/* we got onpress, pressin, pressout and onLongPress in this
        this is the second way of creating the btn  */}
            <TouchableOpacity
                style={styles.btn}
                onLongPress={() => {
                    Alert.alert("I am pressed")
                }}>
                <Text>Press Me</Text>
            </TouchableOpacity>


            <TouchableHighlight
                style={styles.btn}
                onPress={() => {
                    Alert.alert("I am pressed")
                }}>
                <Text>Press Me</Text>
            </TouchableHighlight>



            {/* we got lot of fun in this onhover on.... etc etc this is recommended to use 
             this inline css is used to give dynamic styling run time change 
            */}

            <Pressable
                style={[styles.btn,{backgroundColor:"pink"}]}
                onPress={() => {
                    Alert.alert("OKie Okie")
                }}

            >
                <Text>okie</Text>


            </Pressable>


            <Image
                style={{ width: 100, height: 100 }}
                source={{ uri: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=100" }}
            />

            <Image
                style={{ width: 100, height: 100 }}
                source={require('./assets/test.jpeg')}
            />








        </SafeAreaView>
    )
}

export default BasicComponents


//this is load at once when the app start best practice
const styles = StyleSheet.create({

    //use the percentage unit to make the app responsive 
    container: {

        flex: 1,
        backgroundColor: "#dadada",
        paddingHorizontal: 30,
        alignItems: "center",
        justifyContent: "center",
        gap: 20,

    },

    btn: {
        backgroundColor: "green",
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 50,
        marginVertical: 10,
    }

})