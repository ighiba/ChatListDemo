import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

type Props = {
  style: StyleProp<ViewStyle>,
  title: string;
  onPress: () => void;
};

export default function HeaderButton({ style, title, onPress }: Props) {
  return (
    <View style={style}>
      <Pressable style={styles.container} onPress={ onPress }>
        <Text style={styles.buttonText}>{title}</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#cb210aff'
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 300,
    color: '#ffffff'
  }
});