import { forwardRef } from 'react';
import { Pressable } from 'react-native';

export const Card = forwardRef(({ children, ...props }: any, ref) => {
  return (
    <Pressable {...props} className={`rounded-xl ${props.className ?? ''}`}>
      {children}
    </Pressable>
  );
});

Card.displayName = 'Card';
