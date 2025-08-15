import { StatusBar } from "expo-status-bar";
import { Text, View, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Button } from "~/components/ui/button";

import images from "~/constants/images";

export default function App() {
  return (
    <SafeAreaView>
      <ScrollView
        contentContainerStyle={{ height: "100%" }}
        className="px-8 w-full"
      >
        <View className="mt-20">
          <View className="justify-center items-center">
            <Image source={images.housesearch} resizeMode="contain" />
          </View>
          <Text className="interregular text-lg text-center">
            Lorem ipsum dolor sit amet consectetur. Tortor eget eget eu.
          </Text>
        </View>
        <View className="relative mt-56 h-24">
          <Button
            className="bg-primary_color w-32 h-full absolute right-0"
            onPress={() => router.push("/onboarding")}
          >
            <Text className="font-intersemibold text-white text-base">
              Next
            </Text>
          </Button>
        </View>
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaView>
  );
}
