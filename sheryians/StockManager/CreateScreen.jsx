import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function CreateScreen({ data, setData }) {
    const [isEdit, setisEdit] = useState(false)
    const [name, setname] = useState("")
    const [stock, setstock] = useState("")
    const [edititemid, setedititemid] = useState(null)

    const handleEditSubmit = () => {
        setData(data.map((item) => (
            item.id === edititemid ? { ...item, name: name, stock: stock } : item
        )))
        setisEdit(false);
        setname("");
        setstock("");
        setedititemid(null);
    }

    const handleAdd = () => {
        const newItem = {
            id: Date.now(),
            name: name,
            stock: stock,
        }

        setData([...data, newItem])

        setname("");
        setstock("");
    }

    const deleteitem = (id) => {
        setData(data.filter((item) => item.id !== id))
    }
    const handleEdit = (item) => {
        setisEdit(true)
        setname(item.name)
        setstock(item.stock.toString())
        // setstock(String(item.stock));
        setedititemid(item.id)
    }

    return (


        <View style={styles.container1}>
            <View style={styles.btn1}>
                <TextInput
                    placeholder="enter the product name"
                    placeholderTextColor="#999"
                    style={styles.input1}
                    value={name}
                    onChangeText={setname}
                />

                <TextInput
                    placeholder="enter the stock"
                    placeholderTextColor="#999"
                    style={styles.input1}
                    value={stock}
                    onChangeText={setstock}
                />

                <Pressable style={styles.btnadd1}
                    onPress={() => isEdit ? handleEditSubmit() : handleAdd()}
                >
                    <Text>{isEdit ? "Edit" : "Add"}</Text>
                </Pressable>
            </View>


            <View style={styles.hCont}>
                <Text style={styles.ht}>ItemName</Text>
                <Text style={styles.ht}>Quantity</Text>
            </View>

            <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View>
                        <View style={[styles.ICont, { backgroundColor: item.stock > 20 ? "#aef3be" : "#f8d7da" }]}>                            <Text style={styles.it}>{item.name}</Text>

                            <View style={styles.btnhon}>

                                <Text style={styles.it}>{item.stock}</Text>
                                <Pressable onPress={() => handleEdit(item)}>
                                    <Text>edit</Text>
                                </Pressable>
                                <Pressable onPress={() => deleteitem(item.id)}>
                                    <Text>delete</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                )}

                contentContainerStyle={{ gap: 10 }}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    container1: {
        flex: 1,

    },

    btn1: {
        paddingVertical: 10,
        // justifyContent:"center",
        alignItems: "center",
        gap: 10,
    },
    btnadd1: {
        backgroundColor: "pink",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10,

    },

    hCont: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
    },

    ht: {
        fontSize: 15,
        fontWeight: "bold"
    }

    ,
    ICont: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 20,
    },

    it: {
        fontSize: 15,
    },

    btnhon: {
        flexDirection: "row",
        gap: 20,
    },

    input1: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        width: 200,
        marginBottom: 10,
    },

})