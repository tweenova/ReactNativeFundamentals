import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Profile = ({navigation,route}) => {

    const {id,name} = route.params;
  return (
   <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
        <Text>Profile</Text>
        <Text>id: {id} , Name: {name} </Text>
        <Button title='Search' onPress={()=> navigation.navigate('Search')}/>
      </View>
  )
}

export default Profile

const styles = StyleSheet.create({})