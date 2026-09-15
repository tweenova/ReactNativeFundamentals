import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AllItems = ({ data }) => {
    return (
        <View style={{flex:1}}>
            <View style={styles.hCont}>
                <Text style={styles.ht}>ItemName</Text>
                <Text style={styles.ht}>Quantity</Text>
            </View>

            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View>
                        <View style={[styles.ICont, { backgroundColor: item.stock > 20 ? "#aef3be" : "#f8d7da" }]}>                            <Text style={styles.it}>{item.name}</Text>
                        <Text style={styles.it}>{item.stock}</Text>
                        </View>
                    </View>
                )}

                contentContainerStyle={{ gap: 10 }}
            />

        </View>
    )
}

export default AllItems

const styles = StyleSheet.create({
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
    }

})