import { Pressable } from 'react-native';
import { forwardRef } from 'react';

export const Button = forwardRef(({ children, ...props }: any, ref) => {
  return (
    <Pressable {...props} className={`p-3 rounded-xl shadow-2xl shadow-accent/50 ${props.className ?? ''}`}>
      {children}
    </Pressable>
  );
});
