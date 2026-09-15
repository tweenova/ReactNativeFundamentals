import { Pressable, StyleSheet, Text, View } from 'react-native'
import AllItems from "./AllItems"
import CreateScreen from "./CreateScreen"
import { useState } from 'react';



const TheHome = () => {
    const [view, setView] = useState(0)
  const [data, setData] = useState([
  { id: 1, name: "rice", stock: 12, unit: "kg" },
  { id: 2, name: "wheat", stock: 25, unit: "kg" },
  { id: 3, name: "sugar", stock: 50, unit: "kg" },
  { id: 4, name: "salt", stock: 30, unit: "kg" },
  { id: 5, name: "oil", stock: 15, unit: "liter" },
  { id: 6, name: "milk", stock: 40, unit: "liter" },
  { id: 7, name: "eggs", stock: 100, unit: "piece" },
  { id: 8, name: "bread", stock: 60, unit: "piece" },
  { id: 9, name: "butter", stock: 20, unit: "kg" },
  { id: 10, name: "cheese", stock: 18, unit: "kg" },
  { id: 11, name: "tea", stock: 35, unit: "kg" },
  { id: 12, name: "coffee", stock: 22, unit: "kg" },
  { id: 13, name: "flour", stock: 45, unit: "kg" },
  { id: 14, name: "honey", stock: 12, unit: "liter" },
  { id: 15, name: "jam", stock: 28, unit: "piece" },
  { id: 16, name: "juice", stock: 50, unit: "liter" },
  { id: 17, name: "pasta", stock: 40, unit: "piece" },
  { id: 18, name: "rice noodles", stock: 33, unit: "kg" },
  { id: 19, name: "yogurt", stock: 60, unit: "piece" },
  { id: 20, name: "cream", stock: 15, unit: "liter" },
])
    return (
        <View style={styles.container}>
            <Text style={styles.dashboard}>Dashboard</Text>

            <View style={styles.btnContainer}>

                <Pressable style={[styles.btn, view === 0 ? { backgroundColor: "green" } : null]} onPress={() => setView(0)}>
                    <Text style={[styles.btnText, view === 0 ? { color: "white" } : null]} >All Items</Text>
                </Pressable>
                <Pressable style={[styles.btn, view === 1 ? { backgroundColor: "green" } : null]} onPress={() => setView(1)}>
                    <Text style={[styles.btnText, view === 1 ? { color: "white" } : null]} >LowStock</Text>
                </Pressable>
                <Pressable style={[styles.btn, view === 2 ? { backgroundColor: "green" } : null]} onPress={() => setView(2)}>
                    <Text style={[styles.btnText, view === 2 ? { color: "white" } : null]} >Create</Text>
                </Pressable>

            </View>

            {view === 0 && <AllItems data={data} />}
            {view === 1 && <AllItems data={data.filter((item) => item.stock < 20)} />}
            {view === 2 && <CreateScreen data={data} setData={setData} />}
        </View>
    )
}

export default TheHome

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 10,

    },

    btnContainer: {
        paddingHorizontal: 10,
        flexDirection: "row",
        gap: 10,
    },
    btn: {
        borderWidth: 2,
        borderColor: "green",
        borderRadius: 17,
        paddingHorizontal: 10,
        paddingVertical: 2,

    },
    btnText: {
        color: "green"
    },

    dashboard: {
        fontSize: 50,
        fontWeight: "bold",
        color: "green"

    }

})