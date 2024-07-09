import React, { useState, useLayoutEffect, useEffect } from 'react';
import { Text, View, useWindowDimensions, Pressable } from 'react-native';
import getColors from '../styles/colors';
import getUnits from '../utils/screen-units';
import { ComposeStyle } from '../utils/styles';
import LineLogo, {HasLogo} from './line-logo';
import TimeDisplay from './time-display';

export default function DepartureCard(props) {
  const departure = props.departure;
  const {vh, vw} = getUnits(useWindowDimensions());
  const colors = getColors();
  const dateDep = new Date(departure.when);

  const baseStyles = {
    card: {
      backgroundColor: colors.cardBackground,
      borderRadius: '1%',
      width: '100%',
      height: '12%',
      // marginLeft: '2%',
      // marginRight: '2%',
      paddingLeft: '1%',
      paddingRight: '1%',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: '0.5%',
      flexDirection: 'row',
    },
    logoContainer: {
      minWidth: '13%',
      justifyContent: 'center',
    },
    nameContainer: {
      minWidth: '13%',
      justifyContent: 'center',
    },
    logoName: {
      fontSize: '5%',
      fontWeight: 'bold',
      marginRight: 'auto',
      marginLeft: 'auto',
      paddingVertical: '0.5%',
      paddingLeft: '2%',
      paddingRight: '2%',
      borderRadius: '3%',
    },
    name: {
      color: colors.text,
      fontSize: '6%',
      fontWeight: 'bold',
      paddingVertical: '0%',
      paddingLeft: '1%',
      paddingRight: '1%',
      // marginRight: 'auto',
      // marginLeft: 'auto',
    },
    direction: {
      color: colors.altText,
      fontSize: '5%',
      flex: 1,
      marginLeft: '1%',
      marginRight: '1%',
    },
    time: {
      color: colors.text,
      fontSize: '6%',
    },
  };

  const trainStyles = {
  };

  const firstStyles = {
    card: {
      backgroundColor: colors.cardBackgroundHint,
    },
  };

  const hasLogo = HasLogo(departure.line.name)

  const isRealTrain = (dep) => (
    dep.line.mode == 'train'
    && dep.line.product !== 'suburban'
    && dep.line.product !== 'tram'
    && dep.line.product !== 'subway'
  );

  const makeStyles = () => ComposeStyle([
      baseStyles,
      isRealTrain(departure) && trainStyles,
      !isRealTrain(departure) && departure.first && firstStyles,
  ])

  const [reactiveStyles, setReactiveStyles] = useState(makeStyles());

  useLayoutEffect(() => {
    setReactiveStyles(makeStyles());
  }, [departure]);

  return (
    <Pressable onPress={props.onPress} style={reactiveStyles.card}>
      {hasLogo &&
        <View style={reactiveStyles.logoContainer}>
          <LineLogo name={departure.line.name} style={reactiveStyles.logoName} height={6 * vw} width={'100%'} />
        </View>
      }{!hasLogo &&
        <View style={reactiveStyles.nameContainer}>
          <Text numberOfLines={1} style={reactiveStyles.name}>{departure.line.name}</Text>
        </View>
      }
      <Text numberOfLines={1} style={reactiveStyles.direction}>{departure.direction}</Text>
      <TimeDisplay style={reactiveStyles.time} time={dateDep} seconds={departure.seconds}/>
    </Pressable>
  );
}