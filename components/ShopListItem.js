import { StyleSheet,Text,View } from "react-native";

export default function ShopListItem(Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {Props.title}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
    container:{
        backgroundColor:'green',
        paddingHorizontal:6,
        paddingVertical:2,
        marginVertical:1,
        borderRadius:5,

    },
    text:{
        fontSize:16,
        color:'white'
  } 
});