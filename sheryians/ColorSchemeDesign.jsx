import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const ColorSchemeDesign = () => {
    const theme = useColorScheme();
    const [first, setfirst] = useState(theme)
    const bg = theme === "dark" ? "black" : "white"
    const text = theme === "dark" ? "white" : "black"

    return (
        <SafeAreaView style={[styles.container,{backgroundColor:bg}]}>
            <Text style={{color:text}}>ColorSchemeDesign {first}</Text>

        </SafeAreaView>
    )
}

export default ColorSchemeDesign

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})