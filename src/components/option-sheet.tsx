import { Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Text } from '@/components/ui/text';

export type Option<T extends string> = { value: T; label: string };

/** The scroll view is the sheet's first child so options remain reachable with large text. */
export function OptionSheet<T extends string>({
  title,
  options,
  value,
  onSelect,
  onClose,
}: {
  title: string;
  options: Option<T>[];
  value: T;
  onSelect: (value: T) => void;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{
        gap: 16,
        paddingHorizontal: 16,
        paddingTop: 24,
        paddingBottom: insets.bottom + 16,
      }}>
      <Text variant="h4" role="heading">
        {title}
      </Text>
      <RadioGroup value={value} onValueChange={(next) => onSelect(next as T)} className="gap-0">
        {options.map((option) => (
          <Pressable
            key={option.value}
            className="min-h-12 flex-row items-center gap-4 rounded-md active:bg-accent"
            role="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: option.value === value }}
            onPress={() => onSelect(option.value)}>
            <View pointerEvents="none">
              <RadioGroupItem value={option.value} aria-hidden />
            </View>
            <Text className="flex-1">{option.label}</Text>
          </Pressable>
        ))}
      </RadioGroup>
      <Button variant="outline" onPress={onClose}>
        <Text>{t('common.cancel')}</Text>
      </Button>
    </ScrollView>
  );
}
