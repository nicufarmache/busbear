import { Pressable } from 'react-native';
import { forwardRef } from 'react';

export const Card = forwardRef(({ children, ...props }: any, ref) => {
  return (
    <Pressable {...props} className={`rounded-lg ${props.className ?? ''}`}>
      {children}
    </Pressable>
  );
});
