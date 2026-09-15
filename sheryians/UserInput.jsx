import { useState } from 'react'
import { StyleSheet, Text, View, TextInput, Button } from 'react-native'

const UserInput = () => {
    const [name, setName] = useState()
    const [submitname, setsubmitName] = useState('')

    const handlePress = () => {
        setsubmitName(name)
        setName('')
    }
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Let's take the user input </Text>
            <TextInput
                placeholder="Enter your name "
                style={styles.input}
                value={name}
                onChangeText={(text) => setName(text)}

                
                // keyboardType = "numeric"
            />

            <Button title="PressMe" onPress={handlePress} />


            {/* <Text>{submitname}</Text> */}
            {submitname ? (<Text>Result: {submitname} </Text>) : null}
        </View>
    )
}

export default UserInput

const styles = StyleSheet.create({
    input: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        borderRadius: 7,
    }
})