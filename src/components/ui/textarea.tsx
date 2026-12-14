import { cn } from '@/lib/utils';
import { Platform, type TextInput } from 'react-native';
import { Input } from './input';

function Textarea({
  className,
  multiline = true,
  numberOfLines = 8, // On native, numberOfLines determines the maximum height.
  ...props
}: React.ComponentProps<typeof TextInput> & React.RefAttributes<TextInput>) {
  return (
    <Input
      className={cn(
        'min-h-16',
        Platform.select({
          web: 'field-sizing-content resize-y transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
        }),
        props.editable === false && 'opacity-50',
        className
      )}
      placeholderTextColorClassName="accent-muted-foreground"
      multiline={multiline}
      numberOfLines={numberOfLines}
      textAlignVertical="top"
      {...props}
    />
  );
}

export { Textarea };
