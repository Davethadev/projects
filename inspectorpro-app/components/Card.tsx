import { View, Image } from "react-native";
import { Text } from "~/components/ui/text";
import { images, icons } from "~/constants";
import { CardProps } from "~/types/types";
import { router } from "expo-router";
import { Pressable } from "react-native";

const PropertyCard = ({
  card: {
    id,
    unit_name,
    property_type,
    location,
    inspector_name,
    inspection_date,
  },
}: CardProps) => {
  return (
    <Pressable
      className="rounded-md pb-2 border-[1px] border-[#C3C3C3] shadow-md mt-4 mx-4"
      onPress={() => router.push(`/property/${id}`)}
    >
      <View>
        <Image
          source={images.house}
          resizeMode="cover"
          className="w-full h-40"
        />
      </View>
      <View className="px-2">
        <Text className="text-lg text-black font-intersemibold mt-2">
          {unit_name}
        </Text>
        <View className="flex-row justify-between gap-1 w-full mt-2">
          <View className="flex-row items-center gap-1">
            <View>
              <Image source={icons.warehouse} />
            </View>
            <Text className="text-primary_color text-xs font-interregular">
              {property_type}
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <View>
              <Image source={icons.location} />
            </View>
            <Text className="text-primary_color text-xs font-interregular">
              {location}
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <View>
              <Image source={icons.officer} />
            </View>
            <Text className="text-primary_color text-xs font-interregular">
              {inspector_name}
            </Text>
          </View>
        </View>
        <View className="h-[1px] my-2 bg-light_grey"></View>
        <View className="flex-row items-center gap-1">
          <View>
            <Image source={icons.date} />
          </View>
          <Text className="interregular text-xs text-black">
            To be inspected {inspection_date}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default PropertyCard;
