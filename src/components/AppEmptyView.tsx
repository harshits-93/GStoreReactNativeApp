import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface AppEmptyViewProps {
  title: string;
}

const AppEmptyView = ({ title }: AppEmptyViewProps) => {
  //const { width, height, scale, fontScale } = useWindowDimensions();

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>{title}</Text>
    </SafeAreaView>
  );
};

export default AppEmptyView;
