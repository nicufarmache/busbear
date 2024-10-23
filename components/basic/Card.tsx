import { Pressable } from 'react-native';
import { forwardRef } from 'react';

export const Card = forwardRef(({ children, ...props }: any, ref) => {
  return (
    <Pressable {...props} className={`rounded-lg shadow-2xl shadow-muted/50 ${props.className ?? ''}`}>
      {children}
    </Pressable>
  );
});
