import { StatusBar } from "expo-status-bar";
import { Text, View, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { Button } from "~/components/ui/button";

import images from "~/constants/images";

export default function Onboarding() {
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
        <View className="mt-56">
          <View className="relative">
            <Button
              className="bg-white rounded-lg w-32 absolute left-0"
              onPress={() => router.push("/")}
            >
              <Text className="font-intersemibold text-black text-base">
                Back
              </Text>
            </Button>
          </View>
          <View className="relative">
            <Button
              className="bg-primary_color rounded-lg w-32 absolute right-0"
              onPress={() => router.push("/getstarted")}
            >
              <Text className="font-intersemibold text-white text-base">
                Next
              </Text>
            </Button>
          </View>
        </View>
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaView>
  );
}
