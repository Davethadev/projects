import React, { useState } from "react";
import { View, Text } from "react-native";
import { Button } from "~/components/ui/button";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMultiStepForm } from "~/hooks/useMultiStepSignUpForm";
import SignUpFormOne from "~/components/SignUpFormOne";
import SignUpFormTwo from "~/components/SignUpFormTwo";
import SignUpFormThree from "~/components/SignUpFormThree";

import { SignUpFormProps } from "~/types/types";

const SignUp = () => {
  const SignUpFormData: SignUpFormProps = {
    first_name: "",
    last_name: "",
    email_address: "",
    home_address: "",
    phone_number: "",
    role: "",
    password: "",
    password_confirmation: "",
  };

  const [userData, setUserData] = useState(SignUpFormData);

  const updateFields = (fields: Partial<SignUpFormProps>) => {
    setUserData((prevData) => {
      return { ...prevData, ...fields };
    });
  };

  const { step, isFirstStep, isLastStep, currentStepIndex, back, next } =
    useMultiStepForm([
      <SignUpFormOne {...userData} updateFields={updateFields} />,
      <SignUpFormTwo {...userData} updateFields={updateFields} />,
      <SignUpFormThree {...userData} updateFields={updateFields} />,
    ]);

  return (
    <SafeAreaView className="bg-white h-full">
      <View className="px-8 mt-28">
        <View>{step}</View>
        <View className={isFirstStep ? "mt-24" : "mt-72"}>
          {!isFirstStep && (
            <View className="relative">
              <Button
                className="bg-primary_color_5 rounded-lg w-40 absolute left-0"
                onPress={back}
              >
                <Text className="font-intersemibold text-black text-base">
                  Back
                </Text>
              </Button>
            </View>
          )}
          <View className="relative">
            <Button
              className={`bg-primary_color rounded-lg ${
                currentStepIndex === 1 ? "w-40" : "w-full"
              } absolute right-0`}
              onPress={next}
            >
              <Text className="font-intersemibold text-white text-base">
                {isLastStep ? "Register" : "Next"}
              </Text>
            </Button>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;
