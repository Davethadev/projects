import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";

const Home = () => {
  return (
    <SafeAreaView>
      <View className="bg-white h-full">
        <Text>Profile</Text>
      </View>
    </SafeAreaView>
  );
};

export default Home;
