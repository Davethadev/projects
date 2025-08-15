import { View, Text, Image, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React from "react";

import { images } from "../../constants";

import PropertyCard from "~/components/Card";
import { Button } from "~/components/ui/button";
import EmptyState from "~/components/EmptyState";
import SearchInput from "~/components/SearchInput";
import { upcomingInspections } from "~/constants/upcominginspections";

const Home = () => {
  return (
    <SafeAreaView className="bg-white h-full">
      <FlatList
        data={upcomingInspections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PropertyCard card={item} />}
        ListHeaderComponent={() => (
          <View className="px-4 pt-8">
            <View className="flex-row justify-between items-center">
              <Text className="text-base text-black font-interregular">
                Welcome Jacob,
              </Text>
              <View>
                <Image source={images.avatar} resizeMode="contain" />
              </View>
            </View>
            <View className="flex-row justify-between items-center mt-6">
              <SearchInput />
              <Button className="bg-primary_color w-32">
                <Text className="font-intersemibold text-white text-base">
                  Request
                </Text>
              </Button>
            </View>
            <Text className="text-lg text-black font-intersemibold mt-6">
              Upcoming Inspection
            </Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <EmptyState
            title="No inspections found"
            subtitle="Request an inspection now"
          />
        )}
      />
    </SafeAreaView>
  );
};

export default Home;
