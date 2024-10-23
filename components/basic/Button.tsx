import { Pressable } from 'react-native';
import { forwardRef } from 'react';

export const Button = forwardRef(({ children, ...props }: any, ref) => {
  return (
    <Pressable {...props} className={`p-2 rounded-2xl bg-green-500 shadow-2xl shadow-accent/50 ${props.className ?? ''}`}>
      {children}
    </Pressable>
  );
});
