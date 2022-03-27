import React, { useState } from 'react';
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
      opacity: 0,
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
    nameContainer: {
      width: 30 * vw,
      marginRight: -15 * vw,
      transform: [
        { scaleX: 0.5 },
        { translateX: -15 * vw},
      ],
    },
    name: {
      color: colors.text,
      fontSize: 5 * vw,
      fontWeight: 'bold',
      marginRight: 'auto',
      marginLeft: 'auto',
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
  };

  const firstStyles = {
    card: {
      backgroundColor: colors.cardBackgroundHint,
      height: 6 * vh,
    },
    nameContainer: {
      transform: [
        { scaleY: 2 },
      ],
    },
    direction: {
      // fontSize: 6 * vw,
      // transform: [
      //   { scaleY: 1.2 },
      // ],
    },
    time: {
      // fontSize: 6 * vw,
      transform: [
        { scaleY: 2 },
      ],
    },
  };

  let nameSizeStyle = null;

  const isTrainTrain = (dep) => (
    dep.line.mode == 'train'
    && dep.line.product !== 'suburban'
    && dep.line.product !== 'tram'
    && dep.line.product !== 'subway'
  );

  const makeStyles = () => ComposeStyle([
      baseStyles,
      nameSizeStyle,
      isTrainTrain(departure) && trainStyles,
      !isTrainTrain(departure) && departure.first && firstStyles,
  ])

  const [reactiveStyles, setReactiveStyles] = useState(makeStyles());


  // useLayoutEffect(() => {
  //   if (departure.line.name){
  //     updateDepartures();
  //   }
  // }, [departure.line.name]);

  const onNameLayout = (event) => {
    var {width} = event.nativeEvent.layout;

    const nameTargetWidth = reactiveStyles.nameContainer.width;
    const scaleX = nameTargetWidth / width;
    const translateX = (nameTargetWidth - width) / 4;

    console.log(`onNameLayout width: ${width}, target: ${12 * vw}, scaleX: ${scaleX}, translateX: ${translateX}`)

    if (!nameSizeStyle) {
      nameSizeStyle = {
        name: {
          transform: [
            { scaleX },
          ]
        },
        nameContainer: {
          width: nameTargetWidth,
        },
        card: {
          opacity: 1,
        }
      }

      setReactiveStyles(makeStyles());
    }
  }

  return (
    <View style={reactiveStyles.card}>
      <View style={reactiveStyles.nameContainer}>
        <Text numberOfLines={1} style={reactiveStyles.name}  onLayout={onNameLayout}>{departure.line.name}</Text>
      </View>
      <Text numberOfLines={1} style={reactiveStyles.direction}>{departure.direction}</Text>
        {(departure.seconds<-60) &&
            <Text style={reactiveStyles.time}>Left</Text>
        }
        {(departure.seconds>=-60) && (departure.seconds<0) &&
            <Text style={reactiveStyles.time}>Now</Text>
        }
        {(departure.seconds>=0) && (departure.seconds<3600) &&
            <Text style={reactiveStyles.time}>{Math.ceil(departure.seconds/60)} m</Text>
        }
        {(departure.seconds>=3600) &&
            <Text style={reactiveStyles.time}>{format(dateDep, 'HH:mm')}</Text>
        }
    </View>
  );
}