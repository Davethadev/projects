import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { icons, images } from "~/constants";
import { ScrollView } from "react-native";

const PropertyDetails = () => {
  const { id } = useLocalSearchParams();
  return (
    <SafeAreaView>
      <ScrollView className="bg-white h-full pt-8 pb-8">
        <View className="flex-row items-center gap-4 px-4">
          <Pressable onPress={() => router.back()}>
            <Image source={icons.back} resizeMode="contain" />
          </Pressable>
          <Text className="font-intersemibold text-lg text-black">
            Property
          </Text>
        </View>
        <View>
          <View>
            <Image
              source={images.house}
              resizeMode="contain"
              className="w-full"
            />
          </View>
          <View className="w-full flex-row items-center gap-4">
            <View>
              <Image
                source={images.livingroom}
                resizeMode="contain"
                className=""
              />
            </View>
            <View>
              <Image source={images.bath} resizeMode="contain" className="" />
            </View>
          </View>
        </View>
        <View className="px-4 mt-4">
          <Text className="font-intersemibold text-black text-lg">Patey</Text>
          <Text className="font-interregular text-xl text-black mt-2 mb-5">
            Oregun, Lagos
          </Text>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="w-2 h-2 bg-primary_color rounded-full"></View>
              <Text className="font-interregular text-black text-sm">
                Apartment
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="w-2 h-2 bg-primary_color rounded-full"></View>
              <Text className="font-interregular text-black text-sm">
                5 bedrooms
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="w-2 h-2 bg-primary_color rounded-full"></View>
              <Text className="font-interregular text-black text-sm">
                3 bathrooms
              </Text>
            </View>
          </View>
          <View className="h-[1px] my-5 bg-light_grey"></View>
          <Text className="font-interregular text-xl text-black">
            Inspection Scheduled For
          </Text>
          <View className="flex-row items-center justify-between mt-3">
            <Text className="font-interregular text-black text-sm">
              15th February 2023
            </Text>
            <View className="flex-row items-center gap-2">
              <View className="w-2 h-2 bg-primary_color rounded-full"></View>
              <Text className="font-interregular text-black text-sm">
                Mr Wale Ojo Inspector{" "}
              </Text>
            </View>
          </View>
          <Text className="font-interregular text-black text-sm mt-5">
            Lorem ipsum dolor sit amet consectetur. Semper egestas aliquam a
            nulla. Facilisis amet fringilla fames morbi viverra. Dolor quis
            vitae amet id massa felis cras. Euismod diam tempus amet lobortis
            cras mattis orci. Sit a orci netus sit elementum duis pulvinar id
            ullamcorper. Hendrerit amet nisi nulla ullamcorper tristique
            praesent vitae tortor. Facilisis consectetur risus dolor ac
            ullamcorper morbi sed nec. Massa senectus habitasse egestas
            volutpat. Nec et volutpat facilisi nibh non. Nunc ultrices lacus
            adipiscing purus fringilla nunc nisi placerat. Tincidunt sit turpis
            eget sed nisl vestibulum quam bibendum aenean eleifend at aliquam
            laoreet. Ultrices tortor bibendum varius hendrerit. Dignissim odio
            leo at consequat ut. Mattis vitae ac urna.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PropertyDetails;
