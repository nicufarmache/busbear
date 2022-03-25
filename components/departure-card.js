import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { format } from 'date-fns';

import I18N from '../i18n/i18n';
import FormatDate from '../utils/format-date';
import getColors from '../styles/colors';
import getUnits from '../utils/screen-units';

export default function DepartureCard(props) {
  const locale = props.locale ?? 'en';
  const departure = props.departure;
  const i18n = I18N(locale);
  const formatDate = FormatDate(locale);
  const {vh, vw} = getUnits(useWindowDimensions());
  const colors = getColors();

  const defaultStyles = {
    card: {
      backgroundColor: colors.cardBackground,
      borderRadius: 1 * vw,
      width: 96 * vw,
      height: 5 * vh,
      marginLeft: 2 * vw,
      marginRight: 2 * vw,
      paddingLeft: 1 * vw,
      paddingRight: 1 * vw,
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 0.5 * vw,
      flexDirection: 'row',
    },
    name: {
      color: colors.text,
      fontSize: 5 * vw,
      fontWeight: 'bold',
      width: 12 * vw,
    },
    direction: {
      color: colors.altText,
      fontSize: 4 * vw,
      flex: 1,
      marginLeft: 1 * vw,
      marginRight: 1 * vw,
    },
    time: {
      color: colors.text,
      fontSize: 5 * vw,
    },
  }

  const firstStyles = {
    card: {
      backgroundColor: colors.cardBackground,
      borderRadius: 1 * vw,
      width: 96 * vw,
      height: 13 * vh,
      marginLeft: 2 * vw,
      marginRight: 2 * vw,
      paddingLeft: 1 * vw,
      paddingRight: 1 * vw,
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 0.5 * vw,
      flexDirection: 'column',
      flexWrap: 'wrap',
    },
    name: {
      color: colors.text,
      fontSize: 9 * vw,
      fontWeight: 'bold',
      width: 25 * vw,
      height: 16 * vh,
    },
    direction: {
      color: colors.altText,
      fontSize: 8 * vw,
      flex: 1,
      marginLeft: 1 * vw,
      marginRight: 1 * vw,
      width: 67 * vw,
      height: 7 * vh,
      textAlign: 'right',
    },
    time: {
      color: colors.text,
      fontSize: 8 * vw,
      width: 50 * vw,
      height: 6 * vh,
      alignSelf: 'flex-end',
      textAlign: 'right',
    },
  }


  const styles = StyleSheet.create(departure.first ? firstStyles : defaultStyles);

  const dateDep = new Date(departure.when);
  const DateNow = new Date();
  const seconds = (dateDep.getTime() - DateNow.getTime()) / 1000;

  return (
    <View style={styles.card}>
      <Text numberOfLines={1} style={styles.name}>{departure.line.name}</Text>
      <Text numberOfLines={1} style={styles.direction}>{departure.direction}</Text>
        {(seconds<0) &&
            <Text style={styles.time}>Now</Text>
        }
        {(seconds>=0) && (seconds<3600) &&
            <Text style={styles.time}>{Math.ceil(seconds/60)} m </Text>
        }
        {(seconds>=3600) &&
            <Text style={styles.time}>{format(dateDep, 'HH:mm')}</Text>
        }
    </View>
  );
}