import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function IndexScreen() {
	const router = useRouter();
	const { preview = '' } = useLocalSearchParams<{ preview?: string }>();

	useEffect(() => {
		if (preview) {
			router.replace(`/find-closest?preview=${preview}`);
		} else {
			router.replace("/find-closest");
		}
	}, [preview]);

	return (<View />);
};