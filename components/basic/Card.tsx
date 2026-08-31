import { forwardRef } from 'react';
import { Pressable, View } from 'react-native';

export const Card = forwardRef<any, any>(({ children, className, onPress, ...props }: any, ref) => {
  if (onPress) {
    return (
      <Pressable
        ref={ref}
        onPress={onPress}
        {...props}
        className={`rounded-xl active:scale-[0.985] active:opacity-90 ${className ?? ''}`}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View
      ref={ref}
      {...props}
      className={`rounded-xl ${className ?? ''}`}
    >
      {children}
    </View>
  );
});

Card.displayName = 'Card';
