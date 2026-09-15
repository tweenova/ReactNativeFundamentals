import { Image, StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


const dummy = [
  { id: 1, name: "Jahan", email: "jahan@gmail.com" },
  { id: 2, name: "Ali", email: "ali@gmail.com" },
  { id: 3, name: "Zara", email: "zara@gmail.com" },
  { id: 4, name: "Hassan", email: "hassan@gmail.com" },
  { id: 5, name: "Fatima", email: "fatima@gmail.com" },
  { id: 6, name: "Usman", email: "usman@gmail.com" },
  { id: 7, name: "Ayesha", email: "ayesha@gmail.com" },
  { id: 8, name: "Bilal", email: "bilal@gmail.com" },
  { id: 9, name: "Sana", email: "sana@gmail.com" },
  { id: 10, name: "Hamza", email: "hamza@gmail.com" },
  { id: 11, name: "Iman", email: "iman@gmail.com" },
  { id: 12, name: "Omar", email: "omar@gmail.com" },
  { id: 13, name: "Layla", email: "layla@gmail.com" },
  { id: 14, name: "Rayan", email: "rayan@gmail.com" },
  { id: 15, name: "Nora", email: "nora@gmail.com" },
  { id: 16, name: "Zayn", email: "zayn@gmail.com" },
  { id: 17, name: "Maya", email: "maya@gmail.com" },
  { id: 18, name: "Eli", email: "eli@gmail.com" },
  { id: 19, name: "Sofia", email: "sofia@gmail.com" },
  { id: 20, name: "Liam", email: "liam@gmail.com" },
  { id: 21, name: "Emma", email: "emma@gmail.com" },
  { id: 22, name: "Noah", email: "noah@gmail.com" },
  { id: 23, name: "Ava", email: "ava@gmail.com" },
  { id: 24, name: "Mason", email: "mason@gmail.com" },
  { id: 25, name: "Mia", email: "mia@gmail.com" },
  { id: 26, name: "Ethan", email: "ethan@gmail.com" },
  { id: 27, name: "Sophia", email: "sophia@gmail.com" },
  { id: 28, name: "Logan", email: "logan@gmail.com" },
  { id: 29, name: "Isabella", email: "isabella@gmail.com" },
  { id: 30, name: "Lucas", email: "lucas@gmail.com" },
  { id: 31, name: "Oliver", email: "oliver@gmail.com" },
  { id: 32, name: "Charlotte", email: "charlotte@gmail.com" },
  { id: 33, name: "Henry", email: "henry@gmail.com" },
  { id: 34, name: "Amelia", email: "amelia@gmail.com" },
  { id: 35, name: "Alexander", email: "alexander@gmail.com" },
  { id: 36, name: "Ella", email: "ella@gmail.com" },
  { id: 37, name: "James", email: "james@gmail.com" },
  { id: 38, name: "Grace", email: "grace@gmail.com" },
  { id: 39, name: "Daniel", email: "daniel@gmail.com" },
  { id: 40, name: "Chloe", email: "chloe@gmail.com" },
  { id: 41, name: "Matthew", email: "matthew@gmail.com" },
  { id: 42, name: "Zoe", email: "zoe@gmail.com" },
  { id: 43, name: "David", email: "david@gmail.com" },
  { id: 44, name: "Lily", email: "lily@gmail.com" },
  { id: 45, name: "Joseph", email: "joseph@gmail.com" },
  { id: 46, name: "Natalie", email: "natalie@gmail.com" },
  { id: 47, name: "Jackson", email: "jackson@gmail.com" },
  { id: 48, name: "Hannah", email: "hannah@gmail.com" },
  { id: 49, name: "Samuel", email: "samuel@gmail.com" },
  { id: 50, name: "Emily", email: "emily@gmail.com" }
];

const LearnFlatList = () => {
  return (
    <SafeAreaView style={styles.container}>


      <FlatList

        data={dummy}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image style={styles.image}
              source={{ uri: "data:image/png;base64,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" }}
            />
            <Text>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}

        keyExtractor={item => item.id}
        // ItemSeparatorComponent={<View style={{height:10}}/>}

        //not used with horizontal 
        // numColumns={2}
        // columnWrapperStyle={{justifyContent:"space-evenly"}}


        horizontal

        // extraData={} used for the re render whole flatlist on change i guess



      />

    </SafeAreaView>
  )
}

export default LearnFlatList

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dadada",
    flex: 1,
  },

  card: {
    backgroundColor: "white",
    width: 160,
    height:180,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "pink",
    marginHorizontal:10
  },


  image: {
    width: 80,
    height: 80,
    borderRadius: 40,  // Makes it circular
  }

})