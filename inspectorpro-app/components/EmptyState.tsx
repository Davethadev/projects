import { View, Text } from "react-native";
import React from "react";

import { EmptyStateProps } from "~/types/types";

const EmptyState = ({ title, subtitle }: EmptyStateProps) => {
  return (
    <View className="justify-center items-center px-4">
      <Text className="font-pmedium text-sm text-gray-100">{title}</Text>
      <Text className="text-xl text-center font-psemibold text-white mt-2">
        {subtitle}
      </Text>
    </View>
  );
};

export default EmptyState;
