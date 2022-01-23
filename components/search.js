import { StatusBar } from 'expo-status-bar';
import React, { useState, useContext } from 'react';
import { StyleSheet, View, useWindowDimensions, RefreshControl, ScrollView, Text} from 'react-native';
import { SearchBar } from 'react-native-elements';

import StoreContext from '../utils/store-context';
import Button from '../components/button';
import getColors from '../styles/colors';
import getUnits from '../utils/screen-units';
import StopCard from './stop-card';

let timer;

export default function Search({navigation}) {
  const store = useContext(StoreContext);
  const {vh, vw} = getUnits(useWindowDimensions());
  const colors = getColors();

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    search: {
      width: '100%',
      backgroundColor: colors.background,
    },
    message: {
      flex: -1,
      backgroundColor: colors.background,
      color: colors.hint,
      padding: 20 * vw,
      fontSize: 30,
    },
    results: {
      flex: -1,
      width: '100%',
      alignItems: 'center',
    },
    buttons: {
      flex: 0,
      flexDirection: 'row',
      width: '100%',
      padding: 3 * vw,
      justifyContent: 'space-evenly',
    }
  });

  const updateSearch = (search) => {
    setSearch(search);
    if(search.trim() !== '') doSearch(search.trim());
  };

  const onBack = async () => {
    navigation.goBack();
  }

  const onClear = async () => {
    store.actions.setForceStation(null);
    navigation.goBack();
  }

  const onResultClick = (result) => {
    return () => {
      store.actions.setForceStation(result);
      navigation.goBack();
    }
  }

  const onSearch = () => {
    navigation.navigate('Search');
  }

  const onRefresh = () => {
    store.actions.updateBoard();
  }

  const doSearch = (query) => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const data = await store.vbb.locations(query, {addresses: false, poi: false, results: 10});
      setResults(data);
    }, 400)
  }

  const resultsMap = results.map((result, index) => (
    <StopCard stop={result} onPress={onResultClick(result)} key={index} />
  ));

  return (
    <View style={styles.container}>
      <SearchBar
        containerStyle={styles.search}
        placeholder="Type Here..."
        onChangeText={updateSearch}
        value={search}
      />
      <View style={styles.results}>
        <ScrollView
          horizontal={false}
          snapToInterval={6 * vw}
          keyboardShouldPersistTaps='handled'
          refreshControl={
            <RefreshControl
              refreshing={store.departures.status == 'loading'}
              onRefresh={onRefresh}
            />
          }
          >{resultsMap?.length ? resultsMap : [ <Text style={styles.message} key="0">No results</Text> ]}</ScrollView>
      </View>
      <View style={styles.buttons}>
        <Button title="Back" onPress={onBack} />
        <Button title="Show Closest Stop" onPress={onClear}/>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}