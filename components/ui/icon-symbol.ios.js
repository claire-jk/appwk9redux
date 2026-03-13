import { SymbolView } from 'expo-symbols';

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = 'regular',
}) {
  return (
    <SymbolView
      weight={weight}
      tintColor={color}
      resizeMode="scaleAspectFit"
      name={name}
      style={[
        {
          width: size,   // 修正：將原本斷掉的 width 改為 size
          height: size,  // 修正：將原本斷掉的 height 改為 size
        },
        style,
      ]}
    />
  );
}