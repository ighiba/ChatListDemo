import HeaderButton from "@/components/HeaderButton";
import { StyleSheet, View } from "react-native";

type Props = {
  onRestorePress: () => void;
  onSortPress: () => void;
  onFilterPress: () => void;
  onShufflePress: () => void;
};

export default function ChatHeader({ onRestorePress, onSortPress, onFilterPress, onShufflePress }: Props) {
  return (
    <View style={styles.container}>
      <HeaderButton style={styles.button} title="Restore" onPress={onRestorePress}/>
      <HeaderButton style={styles.button} title="Sort" onPress={onSortPress}/>
      <HeaderButton style={styles.button} title="Filter" onPress={onFilterPress}/>
      <HeaderButton style={styles.button} title="Shuffle" onPress={onShufflePress}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
  },
});