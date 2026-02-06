import { View, Pressable, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'

export default function App() {
  const [variable, setVariable] = useState([]);

  function traerDatos() {
    fetch('https://fakestoreapi.com/products')
      .then(function (response) {
        return response.json()
      })
      .then(function (data) {
        setVariable(data)
      })
  }

  function ocultarDatos(){
    setVariable([]);
  }
  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={traerDatos}>
        <Text style={styles.buttonText}>
          Mostrar datos
        </Text>
      </Pressable>
      <Pressable style={styles.button} onPress={ocultarDatos}>
        <Text style={styles.buttonText}>
          Ocultar datos
        </Text>
      </Pressable>
      <View>
        {variable.map(dato =>
          <View key={dato.id}>
            <Text>
              {dato.title}
            </Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});