import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Platform, TextInput } from 'react-native';

function Input({
  className,
  onFocus,
  onBlur,
  invalid = false,
  ...props
}: React.ComponentProps<typeof TextInput> &
  React.RefAttributes<TextInput> & { invalid?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      placeholderTextColorClassName="accent-muted-foreground"
      className={cn(
        'flex min-h-12 w-full min-w-0 flex-row items-center rounded-md border border-control-border bg-background px-3 py-2 text-base text-foreground shadow-sm shadow-black/5 dark:bg-input/30',
        props.editable === false &&
          cn(
            'opacity-50',
            Platform.select({ web: 'disabled:pointer-events-none disabled:cursor-not-allowed' })
          ),
        Platform.select({
          web: cn(
            'transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground md:text-sm',
            'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
            'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40'
          ),
        }),
        className,
        invalid
          ? focused
            ? 'border-2 border-destructive'
            : 'border-destructive'
          : focused && 'border-2 border-ring'
      )}
      {...props}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
    />
  );
}

export { Input };
