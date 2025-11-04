import { FlatList, StyleSheet, Text, View } from "react-native";

export type ChatModel = { id: number, title: string };

type Props = {
  data: ChatModel[];
}

export default function ChatList({ data }: Props) {
  const keyExtractor = (item: ChatModel) => `${item.id}`;

  const renderItem = ({ item }: { item: ChatModel }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.text}>{`id: ${item.id} ${item.title}`}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    width: '100%',
    height: 80,
    marginTop: 5,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#4fdcd7'
  },
  text: {
    fontSize: 30,
    fontWeight: 500,
  }
})
