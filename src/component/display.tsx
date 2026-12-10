import { useLoaderData } from "expo-router";
import { Suspense } from 'react';
import { ScrollView, Text, View } from "react-native";
import { loader } from "../app/(tab)";

const Home = () => {
    const staticContent = useLoaderData<typeof loader>();

    return (
        <ScrollView style={{ flex: 1 }} >
            <Suspense fallback={<Text>Loading...</Text>}>
                <View style={{ marginTop: 5, width: '95%', alignSelf: 'center' }}>
                    <Text>{staticContent.introductionTitle}</Text>
                </View>
            </Suspense>
        </ScrollView >
    )
}
export default Home