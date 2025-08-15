import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";

import PendingRequestCard from "~/components/PendingRequestCard";
import EmptyState from "~/components/EmptyState";
import { upcomingInspections } from "~/constants/upcominginspections";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";

const Inspection = () => {
  const [value, setValue] = useState("pending_requests");
  return (
    <SafeAreaView className="bg-white h-full">
      <FlatList
        data={upcomingInspections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PendingRequestCard card={item} />}
        ListHeaderComponent={() => (
          <View className="flex-1 justify-center p-6">
            <Tabs
              value={value}
              onValueChange={setValue}
              className="w-full max-w-[400px] mx-auto flex-col gap-1.5"
            >
              <TabsList className="flex-row w-full">
                <TabsTrigger value="pending_requests" className="flex-1">
                  <Text>Pending Requests</Text>
                </TabsTrigger>
                <TabsTrigger value="request_history" className="flex-1">
                  <Text>Request History</Text>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="pending_requests"></TabsContent>
              <TabsContent value="request_history"></TabsContent>
            </Tabs>
          </View>
        )}
        ListEmptyComponent={() => (
          <EmptyState
            title="No pending requests found"
            subtitle="Request an inspection now"
          />
        )}
      />
    </SafeAreaView>
  );
};

export default Inspection;
