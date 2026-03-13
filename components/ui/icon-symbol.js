import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// 這是原本的對應表，保留它
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
};

export function IconSymbol({ name, size = 24, color, style }) {
  return (
    <MaterialIcons 
      color={color} 
      name={MAPPING[name]} 
      size={size} 
      style={style} 
    />
  );
}