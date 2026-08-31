import { forwardRef } from 'react';
import { Pressable } from 'react-native';

export const Card = forwardRef<any, any>(({ children, className, ...props }: any, ref) => {
  return (
    <Pressable
      ref={ref}
      {...props}
      className={`rounded-xl active:scale-[0.985] active:opacity-90 ${className ?? ''}`}
    >
      {children}
    </Pressable>
  );
});

Card.displayName = 'Card';
