import { View, TextInput, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";

import { icons } from "../constants";

const SearchInput = () => {
  const [query, setQuery] = useState("");

  return (
    <View className="w-[60%] h-12 px-4 border-[1px] border-light_grey rounded-lg flex-row items-center gap-2 space-x-4">
      <TouchableOpacity>
        <Image source={icons.search} className="w-5 h-5" resizeMode="contain" />
      </TouchableOpacity>
      <TextInput
        className="text-base text-black flex-1 font-interregular"
        placeholder="Search by location"
        placeholderTextColor="#3E3F3E"
        value={query}
        onChangeText={(e) => setQuery(e)}
      />
    </View>
  );
};

export default SearchInput;
