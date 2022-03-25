import { StatusBar } from 'expo-status-bar';
import React, { useState, useContext, useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions, RefreshControl, ScrollView, Text} from 'react-native';
import { SearchBar } from 'react-native-elements';

import StoreContext from '../utils/store-context';
import Button from '../components/button';
import getColors from '../styles/colors';
import getUnits from '../utils/screen-units';
import StopCard from './stop-card';

let timer = 0;
let mounted = false;

export default function Search({navigation}) {
  const store = useContext(StoreContext);
  const {vh, vw} = getUnits(useWindowDimensions());
  const colors = getColors();

  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState('Start typing to see results');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    search: {
      flex: 0,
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
      flex: 1,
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
  };

  useEffect(() => {
    if(search.trim() !== '')
      doSearch(search.trim());
    else
      if (store.location)
        doDefaultSearch();
  }, [search]);

  useEffect(() => {
    mounted = true;

    return function cleanup() {
      if(timer) {
        mounted = false;
        clearTimeout(timer);
        console.log('doDefaultSearch Timer Stopped');
      }
    }
  }, []);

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

  const doDefaultSearch = async () => {
      setMessage('Loading...');
      const data = await store.vbb.nearby({
        type: 'location',
        latitude: store.location.coords.latitude,
        longitude: store.location.coords.longitude,
      }, {distance: 1000, poi: false, results: 10});
      if (mounted) {
        setResults(data);
        setMessage(null);
      }
  }

  const doSearch = (query) => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      setMessage('Loading...');
      const data = await store.vbb.locations(query, {addresses: false, poi: false, results: 10});
      if (mounted) {
        setResults(data);
        setMessage(null);
      }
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
          >{resultsMap?.length ? resultsMap : [
            <Text style={styles.message} key="0">{message !== null ? message : 'No results'}</Text>
          ]}
        </ScrollView>
      </View>
      <View style={styles.buttons}>
        <Button title="Back" onPress={onBack} />
        <Button title="Show Closest Stop" onPress={onClear}/>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}