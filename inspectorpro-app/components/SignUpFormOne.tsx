import React from "react";
import FormField from "../components/FormField";
import { SignUpFormProps } from "~/types/types";
import { View, Text, ScrollView } from "react-native";

type SignUpFormOneProps = SignUpFormProps & {
  updateFields: (fields: Partial<SignUpFormProps>) => void;
};

const SignUpFormOne = ({
  first_name,
  last_name,
  phone_number,
  email_address,
  updateFields,
}: SignUpFormOneProps) => {
  return (
    <ScrollView>
      <View className="w-full">
        <Text className="text-4xl text-black font-interbold">Welcome</Text>
        <Text className="text-lg text-black font-intersemibold mt-6">
          Get your property inspected by professionals in the field.
        </Text>
        <FormField
          title="First Name"
          value={first_name}
          handleChangeText={(e) => updateFields({ first_name: e })}
          otherStyles="mt-20"
          keyboardType=""
          placeholder="First Name"
        />
        <FormField
          title="Last Name"
          value={last_name}
          handleChangeText={(e) => updateFields({ last_name: e })}
          otherStyles="mt-6"
          keyboardType=""
          placeholder="Last Name"
        />
        <FormField
          title="Phone Number"
          value={phone_number}
          handleChangeText={(e) => updateFields({ phone_number: e })}
          otherStyles="mt-6"
          keyboardType=""
          placeholder="Email"
        />
        <FormField
          title="Email Address"
          value={email_address}
          handleChangeText={(e) => updateFields({ email_address: e })}
          otherStyles="mt-6"
          keyboardType="email-address"
          placeholder="Email Address"
        />
      </View>
    </ScrollView>
  );
};

export default SignUpFormOne;
