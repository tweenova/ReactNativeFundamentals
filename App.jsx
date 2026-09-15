import { Platform, StyleSheet, Text, View } from 'react-native'
// import BasicComponents from './sheryians/BasicComponents'
// import ColorSchemeDesign from './sheryians/ColorSchemeDesign'
// import LearnFlexAndScrollView from './sheryians/LearnFlexAndScrollView'
// import LearnFlatList from './sheryians/LearnFlatList'
// import UserInput from './sheryians/UserInput'
import Home from './sheryians/navigation/Home'
import Profile from './sheryians/navigation/Profile'
import Search from './sheryians/navigation/Search'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';


//both are used in the stack navigation
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';


import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';

import TheHome from './sheryians/StockManager/TheHome'


// import { createDrawerNavigator } from '@react-navigation/drawer';

// const Drawer = createDrawerNavigator();

// function MyDrawer() {
//   return (
//     <Drawer.Navigator>
//       <Drawer.Screen name="Home" component={Home} />
//       <Drawer.Screen name="Profile" component={Profile} />
//       <Drawer.Screen name="Search" component={Search} />
//     </Drawer.Navigator>
//   );
// }




const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator initialRouteName='Home'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "pink",
        tabBarLabelStyle: {
          fontSize: 12,
        },

        tabBarStyle: {
          height: 60,
          paddingBottom: Platform.OS === 'android' ? 10 : 0,
        }

      }}
    >

      <Tab.Screen name="Profile" component={Profile}
        options={
          {
            tabBarIcon: ({ size, color }) => (
              <SimpleLineIcons name="home" size={size} color={color} />
            )
          }
        }

      />
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Search" component={Search} />
    </Tab.Navigator>
  );
}


//used for the stack naviagtion 
const Stack = createStackNavigator();

const StackNavCombo = () => {
  return (
    <Stack.Navigator initialRouteName='Home'
      screenOptions={
        {
          headerStyle: { backgroundColor: "yellow" }
        }}
    >
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Home" component={Home}
        options={{
          headerShown: false,
          title: "HomeScreenHoon",
          headerStyle: { backgroundColor: "red" }
        }}
      />
      <Stack.Screen name="Search" component={Search} />
    </Stack.Navigator>

  )
}



// a page / component at one place easy solution to keep all the things in one file but separated
// const TheHome = () => {
//   return (
//     <View>
//       <Text>i am the home</Text>
//     </View>
//   )
// }


const App = () => {
  return (
    // <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
    //   {/* <BasicComponents/> */}
    //   {/* <ColorSchemeDesign/> */}
    //   {/* <LearnFlexAndScrollView/> */}
    //   {/* <LearnFlatList/> */}
    //   {/* <UserInput/> */}

    //   {/* the component inside this file */}
    //   {/* <TheHome/> */}


    //   {/* the components that are not in this file */}



    // </View>
    <SafeAreaView style={{ flex: 1 }}>
        <TheHome/>
      {/* <NavigationContainer> */}
        {/* <StackNavCombo /> */}
        {/* <MyTabs /> */}
        {/* <MyDrawer/> */}
      {/* </NavigationContainer> */}
    </SafeAreaView>



  )
}

export default App

const styles = StyleSheet.create({})