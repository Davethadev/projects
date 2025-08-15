import React, { useState } from "react";
import FormField from "../components/FormField";
import { SignUpFormProps } from "~/types/types";
import { View, Text, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";

type SignUpFormTwoProps = SignUpFormProps & {
  updateFields: (fields: Partial<SignUpFormProps>) => void;
};

const SignUpFormTwo = ({
  role,
  home_address,
  updateFields,
}: SignUpFormTwoProps) => {
  const [selectedRole, setSelectedRole] = useState([
    "Landlord",
    "Property Manager",
  ]);
  return (
    <ScrollView>
      <View className="w-full">
        <Text className="text-4xl text-black font-interbold">Welcome</Text>
        <Text className="text-lg text-black font-intersemibold mt-6">
          Get your property inspected by professionals in the field.
        </Text>
        <Picker
          selectedValue={selectedRole}
          onValueChange={(itemValue, itemIndex) => setSelectedRole(itemValue)}
          placeholder="Role"
          // className="w-full h-16 px-4 bg-primary_color_5 rounded-2xl"
          style={{
            width: "100%",
            backgroundColor: "#EAF2ED",
            // height: 16,
            borderRadius: 16,
            paddingHorizontal: 4,
            marginTop: 80,
          }}
        >
          <Picker.Item
            label="Landlord"
            value="1"
            style={{ fontFamily: "Inter-Regular", fontSize: 15 }}
          />
          <Picker.Item label="Property Manager" value="2" />
        </Picker>
        {/* <FormField
          title="Role"
          value={role}
          handleChangeText={(e) => updateFields({ role: e })}
          otherStyles="mt-20"
          keyboardType=""
          placeholder="Role"
        /> */}
        <FormField
          title="Home Address"
          value={home_address}
          handleChangeText={(e) => updateFields({ home_address: e })}
          otherStyles="mt-6"
          keyboardType=""
          placeholder="Home Address"
        />
      </View>
    </ScrollView>
  );
};

export default SignUpFormTwo;
