import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const LearnFlexAndScrollView = () => {
    return (
        // <SafeAreaView style={styles.container}>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     {/* <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View>
        //     <View style={styles.box1}></View>
        //     <View style={styles.box2}></View>
        //     <View style={styles.box3}></View> */}
        // </SafeAreaView>
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.container}
                horizontal

                //use to give the gap: 
                contentContainerStyle={{gap:10}}


            >
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
                <View style={styles.box1}></View>
                <View style={styles.box2}></View>
                <View style={styles.box3}></View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default LearnFlexAndScrollView

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "black",


        // flexDirection: "row", //main axis
        // justifyContent: "center",
        // alignItems:"center",


        // flexWrap: "wrap",
        // justifyContent:"center",
        // alignItems:"center" //this not work with wrap
        // alignContent:"center"


    },

    //1+1+1 = 3 so it each part take 1/3 of the screen cause total is 3
    // box1: {
    //     flex: 1,
    //     backgroundColor: "pink"
    // },
    // box2: {
    //     flex: 1,
    //     backgroundColor: "yellow"
    // },
    // box3: {
    //     flex: 1,
    //     backgroundColor: "red"
    // }

    box1: {
        width: 80,
        height: 80,
        backgroundColor: "pink",
        // alignSelf:"stretch"


        borderRadius: 50,


    },
    box2: {
        width: 80,
        height: 80,
        backgroundColor: "yellow",

        //they both work same here
        // flexGrow:1,
        // flex:1,
        borderRadius: 50,


    },
    box3: {
        width: 80,
        height: 80,
        backgroundColor: "red",

        borderRadius: 50,

    }

})