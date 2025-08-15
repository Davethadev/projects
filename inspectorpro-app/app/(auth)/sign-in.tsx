import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormField from "../../components/FormField";
import React, { useState } from "react";

import { router } from "expo-router";
import { Button } from "~/components/ui/button";

const SignIn = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async () => {};

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView>
        <View className="w-full min-h-[85vh] px-8 mt-28">
          <Text className="text-4xl text-black font-interbold">
            Welcome Back!
          </Text>
          <Text className="text-lg text-black font-intersemibold mt-6">
            Get your property inspected by professionals in the field.
          </Text>
          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles="mt-20"
            keyboardType="email-address"
            placeholder="Email"
          />

          <FormField
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles="mt-6"
            placeholder="Password"
          />
          <Button
            className="bg-primary_color rounded-lg w-full text-center h-24 mt-20"
            onPress={() => router.push("/home")}
          >
            <Text className="font-intersemibold text-white text-base">
              Sign In
            </Text>
          </Button>
          <View className="mt-4 flex-row gap-2">
            <Text className="text-base text-black font-interregular">
              Don't have an account?
            </Text>
            <Text
              className="text-base text-red-500 font-interregular"
              onPress={() => router.push("/sign-up")}
            >
              Register
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
