import { AppView } from "@/components/AppView";
import { Button } from "@/components/basic/Button";
import { Card } from "@/components/basic/Card";
import { Timeline } from "@/components/Timeline";
import { useTranslation } from "@/contexts/I18n";
import { useDepartures } from "@/hooks/useDepartures";
import { useFastStart } from "@/hooks/useFastStart";
import { useLocation } from "@/hooks/useLocation";
import { useStop } from "@/hooks/useStop";
import { useStops } from "@/hooks/useStops";
import { useQueryClient } from "@tanstack/react-query";
import { Redirect, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Text, View } from "react-native";

export default function FindClosestScreen() {
  const { nofast = '', preview = '' } = useLocalSearchParams<{ nofast?: '' | 'true'; preview?: string }>();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const enableFastStart = nofast !== 'true';

  const statuses = useMemo(() => [
    { label: t('findClosest.steps.gettingLocation') },
    { label: t('findClosest.steps.findingStop') },
    { label: t('findClosest.steps.gettingDepartures') },
    { label: t('findClosest.steps.done') },
  ], [t]);

  const location = useLocation();
  const fastStartEnabled = !preview && enableFastStart && !!(
      (location?.isSuccess ?? false) &&
      location?.data?.latitude &&
      location?.data?.longitude
    )

  const fastStart = useFastStart({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    enabled: fastStartEnabled,
  });

  const stopsEnabled = !preview && (enableFastStart
    ? !!fastStart.data?.stops
    : !!(
        (location?.isSuccess ?? false) &&
        location?.data?.latitude &&
        location?.data?.longitude
      ));

  const stops = useStops({
    latitude: location?.data?.latitude,
    longitude: location?.data?.longitude,
    results: 1,
    enabled: stopsEnabled,
  });

  const departuresEnabled = !preview && (enableFastStart
    ? !!(fastStart.data?.stops?.[0]?.id && fastStart.data?.departures)
    : !!(stopsEnabled && stops.data?.[0]?.id));
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const stop = useStop({ id: stops.data?.[0]?.id ?? '', enabled: departuresEnabled });
  const departures = useDepartures({ stopId: stops.data?.[0]?.id, enabled: departuresEnabled })

  const targetStopId = enableFastStart
    ? (fastStart.data?.stops?.[0]?.id || stops.data?.[0]?.id)
    : stops.data?.[0]?.id;

  const currentStep = (() => {
    if (preview) return Number(preview) || 2;
    if (!location.isSuccess) return 1;
    if (enableFastStart) {
      if (!fastStart.isSuccess) return 2;
      return 4;
    } else {
      if (!stops.isSuccess) return 2;
      if (!departures.isSuccess) return 3;
      return 4;
    }
  })();

  const [displayPosition, setDisplayPosition] = useState(preview ? (Number(preview) || 2.4) : 1);
  const currentStepRef = useRef(currentStep);
  currentStepRef.current = currentStep;

  useEffect(() => {
    if (preview) {
      setDisplayPosition(Number(preview) || 2.4);
      return;
    }
    setDisplayPosition((prev) => Math.max(prev, currentStep));

    if (currentStep >= 4) return;

    const interval = setInterval(() => {
      setDisplayPosition((prev) => {
        const step = currentStepRef.current;
        if (step >= 4) return 4;
        const maxForStep = step + 0.85;
        const base = Math.max(prev, step);
        const next = base + 0.025;
        return next > maxForStep ? maxForStep : next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [currentStep, preview]);

  const onRestart = () => {
    setDisplayPosition(1);
    queryClient.resetQueries({ queryKey: ['location'] });
    queryClient.resetQueries({ queryKey: ['fast-start'] });
    queryClient.resetQueries({ queryKey: ['stops'] });
    queryClient.resetQueries({ queryKey: ['departures'] });
  };

  const canRedirect = !preview && (enableFastStart
    ? (location.isSuccess && fastStart.isSuccess && !!targetStopId)
    : (location.isSuccess && stops.isSuccess && departures.isSuccess && !!targetStopId));

  const noError = !location.isError && !stops.isError && !departures.isError && !fastStart.isError;

  return (
    <AppView>
      <View className="flex-1 flex-column content-start gap-4 m-4">
        <View className='flex flex-col gap-2'>
          <Text className='color-primary text-2xl font-bold mb-4'>{t('findClosest.title')}</Text>
          { noError && <Timeline big={true} statuses={statuses} position={displayPosition} /> }
          { location.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>{t('findClosest.errors.locationTitle')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.locationMessage')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.details', { details: location.error.message })}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>{t('findClosest.actions.retry')}</Text>
              </Button>
            </Card>
          }
          { fastStart.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>{t('findClosest.errors.stopsTitle')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.tryAgainLater')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.details', { details: fastStart.error.message })}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>{t('findClosest.actions.retry')}</Text>
              </Button>
            </Card>
          }
          { stops.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>{t('findClosest.errors.stopsTitle')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.tryAgainLater')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.details', { details: stops.error.message })}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>{t('findClosest.actions.retry')}</Text>
              </Button>
            </Card>
          }
          { departures.isError && 
            <Card className='bg-muted overflow-hidden relative color-primary p-4 flex-column gap-4 justify-center items-center'>
              <Text className='color-primary/50 text-2xl'>{t('findClosest.errors.departuresTitle')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.tryAgainLater')}</Text>
              <Text className='color-primary/50 text-md'>{t('findClosest.errors.details', { details: departures.error.message })}</Text>
              <Button onPress={onRestart} className="bg-muted shadow-2xl m-4 p-4 mr-auto">
                <Text className='color-primary self-start'>{t('findClosest.actions.retry')}</Text>
              </Button>
            </Card>
          }
        </View>
        { fastStartEnabled && fastStart.isError &&
          <Redirect href={`/find-closest?nofast=true`} />
        }
        {canRedirect && targetStopId && (   
          <Redirect href={`/stop/${targetStopId}`} />
        )}
      </View>
    </AppView>
  );
}
