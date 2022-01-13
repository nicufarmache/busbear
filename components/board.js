import { StatusBar } from 'expo-status-bar';
import React, { useContext } from 'react';
import { StyleSheet, View, RefreshControl, ScrollView, useWindowDimensions, Text, PermissionsAndroid} from 'react-native';

import StoreContext from '../utils/store-context';
import DepartureCard from '../components/departure-card';
import Button from '../components/button';
import colors from '../styles/colors';

export default function Board({navigation}) {
  const store = useContext(StoreContext);

  const { height, width } = useWindowDimensions()
  const maxWidth = height/1.8
  const vw = (width < maxWidth) ? width / 100 : maxWidth / 100;
  const vh = height / 100;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    message: {
      flex: -1,
      backgroundColor: colors.background,
      color: colors.hint,
      padding: 20 * vw,
      fontSize: 30,
    },
    cards: {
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

  const cards = store.departures?.data?.map((departure, index) => (
    <DepartureCard locale={store.locale} departure={departure} key={index}/>
  ));

  const onSearch = () => {
    navigation.navigate('Search');
  }

  const onRefresh = () => {
    store.actions.updateBoard();
  }

  return (
    <View style={styles.container}>
      {store.departures.status == 'start' &&
        <Text style={styles.message}>{store.departures.message ?? ''}</Text>
      }
      {store.departures.status == 'loading' &&
        <Text style={styles.message}>{store.departures.message ?? 'Loading...'}</Text>
      }
      {store.departures.status == 'error' &&
        <Text style={styles.message}>{store.departures.message ?? 'Error'}</Text>
      }
      {store.departures.status == 'done' &&
        <View style={styles.cards}>
          <ScrollView
            horizontal={false}
            snapToInterval={6 * vw}
            refreshControl={
              <RefreshControl
                refreshing={store.departures.status == 'loading'}
                onRefresh={onRefresh}
              />
            }
            >{cards?.length ? cards : [ <Text style={styles.message} key="0">No trips</Text> ]}</ScrollView>
        </View>
      }
      <View style={styles.buttons}>
        <Button title="Search" onPress={onSearch}/>
      </View>
      <StatusBar style={{translucent: false}} />
    </View>
  );
}