import { forwardRef } from 'react';
import { Pressable } from 'react-native';

export const Button = forwardRef<any, any>(({ children, className, ...props }: any, ref) => {
  return (
    <Pressable
      ref={ref}
      {...props}
      className={`p-3 rounded-xl active:scale-95 active:opacity-80 ${className ?? ''}`}
    >
      {children}
    </Pressable>
  );
});

Button.displayName = 'Button';
