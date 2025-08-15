import { StatusBar } from "expo-status-bar";
import { Text, View, Image, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Button } from "~/components/ui/button";

import images from "~/constants/images";

export default function GetStarted() {
  return (
    <SafeAreaView>
      <ScrollView contentContainerStyle={{ height: "100%" }} className="px-8">
        <View className="mt-20">
          <View className="justify-center items-center">
            <Image source={images.housesearch} resizeMode="contain" />
          </View>
          <Text className="interregular text-lg text-center">
            Lorem ipsum dolor sit amet consectetur. Tortor eget eget eu.
          </Text>
        </View>
        <Button
          className="bg-primary_color mt-56"
          onPress={() => router.push("/sign-in")}
        >
          <Text className="font-intersemibold text-white text-base">
            Get started
          </Text>
        </Button>
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaView>
  );
}
