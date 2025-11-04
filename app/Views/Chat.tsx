import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatHeader from "./ChatHeader";
import ChatList, { ChatModel } from "./ChatList";

export default function Chat() {
  let [chats, setChats] = useState<ChatModel[]>(makeChats(100));

  const restoreChatListHandler = () => {
    console.log('restore');
    setChats(makeChats(100));
  };

  const sortChatListHandler = () => {
    console.log('sort');
    setChats(prev => sortChats(prev));
  }

  const filterChatListHandler = () => {
    console.log('filter');
    setChats(prev => filterChats(prev));
  }

  const shuffleChatListHandler = () => {
    console.log('shuffle');
    setChats(prev => shuffle(prev));
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <ChatHeader 
        onRestorePress={restoreChatListHandler}
        onSortPress={sortChatListHandler}
        onFilterPress={filterChatListHandler}
        onShufflePress={shuffleChatListHandler}
      />
      <View style={styles.container}>
        <View style={styles.listContainer}>
          <ChatList data={chats}/>
        </View>
      </View>
    </SafeAreaView>
  );
}

export function makeChats(length: number): ChatModel[] {
  return Array.from({ length: length}, (_, index) => ({
    id: index + 1,
    title: `Chat ${index + 1}`,
  }));
}

export function sortChats(chats: ChatModel[]): ChatModel[] {
  return chats.slice().sort((lhs, rhs) => lhs.id - rhs.id);
}

export function filterChats(chats: ChatModel[]): ChatModel[] {
  return chats.filter((chatModel) => isOdd(chatModel.id) ? chatModel : undefined );
}

export function isOdd(num: number): boolean {
  return num % 2 != 0;
}

export function shuffle<T>(items: readonly T[]): T[] {
  const array = items.slice();

  for (let index = array.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
  }

  return array;
}

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContainer: {
    width: '100%',
    height: '100%',
    marginTop: 10,
  },
});