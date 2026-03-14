import React from 'react'
import { Text, Image, TouchableOpacity, Pressable, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}> Hello world </Text>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.image}
      />
      <TouchableOpacity 
        onPress={() => alert('Button Pressed')}
        style={styles.button}>
        <Text > Click Me </Text>
      </TouchableOpacity> 
      <Pressable
        onPress={() => alert('Pressable Pressed')}
        style={styles.button}
      >
        <Text> Press Me </Text>
      </Pressable>

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:{
      flex: 1, 
      justifyContent: 'center',
      alignItems: 'center' 
    },
  text: {
    fontSize: 24,
    fontWeight: '900',
  },
  image:{
    width: 250, 
    height: 250
  },
  button:{
    backgroundColor: 'skyblue',
    padding: 10, 
    borderRadius: 5, 
    marginTop: 10
  }
})