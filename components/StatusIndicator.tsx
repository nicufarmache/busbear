import { useState, useEffect } from "react";
import { View } from "react-native";
import { QueryState, useQueryClient } from "@tanstack/react-query";
import { cssInterop } from "nativewind";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable } from "react-native";

cssInterop(MaterialIcons, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

cssInterop(MaterialCommunityIcons, {
  className: {
    target: "style",
    nativeStyleToProp: {
      color: true,
    },
  },
});

function calculateClassName(state: Record<any, any> | undefined | null) {
  if (!state) {
    return "color-primary-background";
  }
  if (state.fetchStatus === "fetching") {
    return "color-primary";
  }
  if (state.fetchStatus === "paused") {
    return "color-yellow-500";
  }
  if (state.status === "success") {
    return "color-green-500";
  }
  if (state.status === "error") {
    return "color-red-500";
  }
  if (state.status === "pending") {
    return "color-primary-background";
  }
  return "c-indigo-background";
}

export function StatusIndicator() {
  const queryClient = useQueryClient();
  const queryCache = queryClient.getQueryCache();
  const [departuresState, setDeparturesState] = useState<Record<
    any,
    any
  > | null>(null);
  const [stopsState, setStopsState] = useState<Record<any, any> | null>(null);
  const [locationsState, setLocationsState] = useState<Record<any, any> | null>(
    null,
  );

  const updateState = (key: string, state: QueryState<any, any> | null) => {
    // console.log(key, state)
    if (key === "departures") {
      if (state?.error?.message === 'No departures found') {
        setDeparturesState({ fetchStatus: 'success', status: 'success' })
      } else {
        setDeparturesState(state);
      }
    }
    if (key === "stops") {
      setStopsState(state);
    }
    if (key === "location") {
      setLocationsState(state);
    }
  };

  useEffect(() => {
    queryCache.findAll().forEach((query) => {
      updateState(query.queryKey[0] as string, query.state);
    });

    const unsubscribe = queryCache.subscribe((event) => {
      if (event.type !== "updated") return;
      const key = event.query.queryKey[0];
      console.log(
        "Event:",
        event.type,
        key,
        event.query.state.fetchStatus,
        event.query.state.status,
      );
      updateState(key, event.query.state);
    });
    return unsubscribe;
  }, []);

  return (
    <View>
      <Pressable
        className="w-32 flex-row justify-between p-2 rounded-2xl bg-muted shadow-2xl shadow-muted/50"
        onPress={() => queryClient.invalidateQueries()}
      >
        <MaterialIcons
          className={calculateClassName(locationsState)}
          name="location-on"
          size={24}
        />
        <MaterialCommunityIcons
          className={calculateClassName(stopsState)}
          name="bus-stop-covered"
          size={24}
        />
        <MaterialIcons
          className={calculateClassName(departuresState)}
          name="departure-board"
          size={24}
        />
      </Pressable>
    </View>
  );
}
