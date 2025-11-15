import { Button, TextInput, StyleSheet, View} from "react-native";
import { useState } from "react";

export default function ItemInput(props) {
  const [enteredItemText, setEnteredItemText] = useState("");

  function onPressButtonHandler() {
    props.onPress(enteredItemText);
    setEnteredItemText(""); 
  }

  return (
    <View style={styles.container}>
        <View style={styles.inputContainer}>
        <TextInput 
        styles={styles.textInput}
        placeholder="Escriba el articulo a comprar"
        onChangeText= {(enteredText) => 
          setEnteredItemText(enteredText)}
          value= {enteredItemText}
        />
        </View>
        <Button title="Agregar"
        onPress={onPressButtonHandler} />
    </View>
  );
}


const styles = StyleSheet.create({
    
    container: {
    flexDirection: 'row',
    gap: 8,
  },
  inputContainer: {
    flex: 1,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: 'lightgray', 
},
    textInput: {    
    fontSize:16,
  },
});