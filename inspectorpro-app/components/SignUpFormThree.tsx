import React from "react";
import FormField from "../components/FormField";
import { SignUpFormProps } from "~/types/types";
import { View, Text, ScrollView } from "react-native";

type SignUpFormThreeProps = SignUpFormProps & {
  updateFields: (fields: Partial<SignUpFormProps>) => void;
};

const SignUpFormThree = ({
  password,
  password_confirmation,
  updateFields,
}: SignUpFormThreeProps) => {
  return (
    <ScrollView>
      <View className="w-full">
        <Text className="text-4xl text-black font-interbold">Welcome</Text>
        <Text className="text-lg text-black font-intersemibold mt-6">
          Get your property inspected by professionals in the field.
        </Text>
        <FormField
          title="Password"
          value={password}
          handleChangeText={(e) => updateFields({ password: e })}
          otherStyles="mt-20"
          placeholder="Password"
        />
        <FormField
          title="Confirm Password"
          value={password_confirmation}
          handleChangeText={(e) => updateFields({ password_confirmation: e })}
          otherStyles="mt-6"
          placeholder="Confirm Password"
        />
      </View>
    </ScrollView>
  );
};

export default SignUpFormThree;
