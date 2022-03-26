import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { format } from 'date-fns';
import getColors from '../styles/colors';
import getUnits from '../utils/screen-units';
import { ComposeStyle } from '../utils/styles';

export default function DepartureCard(props) {
  const departure = props.departure;
  const {vh, vw} = getUnits(useWindowDimensions());
  const colors = getColors();
  const dateDep = new Date(departure.when);

  const baseStyles = {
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
  };

  const trainStyles = {
    name: {
      transform: [
        { scaleX: 0.6 },
        { translateX:  -7 * vw },
      ],
      marginRight: -7 * vw,
      width: 19 * vw,
      backgroundColor: colors.cardBackgroundHint,
      borderRadius: 2,
      paddingLeft: 2,
      paddingRight: 2,
    }
  };

  const firstStyles = {
    card: {
      backgroundColor: colors.cardBackgroundHint,
      height: 6 * vh,
    },
    name: {
      transform: [
        { scaleY: 2 },
      ],
    },
    direction: {
      fontSize: 6 * vw,
      transform: [
        { scaleY: 1.2 },
      ],
    },
    time: {
      fontSize: 6 * vw,
      transform: [
        { scaleY: 1.2 },
      ],
    },
  };

  const isTrainTrain = (dep) => (
    dep.line.mode == 'train'
    && dep.line.product !== 'suburban'
    && dep.line.product !== 'tram'
    && dep.line.product !== 'subway'
  );

  const styles = StyleSheet.create(ComposeStyle([
    baseStyles,
    isTrainTrain(departure) && trainStyles,
    !isTrainTrain(departure) && departure.first && firstStyles,
  ]));

  return (
    <View style={styles.card}>
      <Text numberOfLines={1} style={styles.name}>{departure.line.name}</Text>
      <Text numberOfLines={1} style={styles.direction}>{departure.direction}</Text>
        {(departure.seconds<-60) &&
            <Text style={styles.time}>Left</Text>
        }
        {(departure.seconds>=-60) && (departure.seconds<0) &&
            <Text style={styles.time}>Now</Text>
        }
        {(departure.seconds>=0) && (departure.seconds<3600) &&
            <Text style={styles.time}>{Math.ceil(departure.seconds/60)} m</Text>
        }
        {(departure.seconds>=3600) &&
            <Text style={styles.time}>{format(dateDep, 'HH:mm')}</Text>
        }
    </View>
  );
}