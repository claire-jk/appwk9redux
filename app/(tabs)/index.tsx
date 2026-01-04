import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { decreaseOne, increaseOne } from '../../redux/counterSlice';

export default function HomeScreen() {
  // 從 state.counter 取得數值
  const counterValue = useSelector((state: any) => state.counter.counterValue);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>COUNTER</Text>
      
      {/* 數字顯示區 */}
      <View style={styles.counterWrapper}>
        <Text style={styles.counterText}>
          {counterValue !== undefined ? counterValue : 0}
        </Text>
      </View>
      
      {/* 按鈕區 */}
      <View style={styles.buttonRow}>
        {/* 減號按鈕 */}
        <TouchableOpacity 
          style={[styles.circleButton, styles.minusBtn]} 
          onPress={() => dispatch(decreaseOne())}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        {/* 加號按鈕 */}
        <TouchableOpacity 
          style={[styles.circleButton, styles.plusBtn]} 
          onPress={() => dispatch(increaseOne())}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#F5F7FA', // 淺灰色背景
  },
  label: {
    fontSize: 14,
    color: '#ABB1BB',
    letterSpacing: 2,
    fontWeight: '600',
    marginBottom: 10,
  },
  counterWrapper: {
    marginBottom: 40,
  },
  counterText: { 
    fontSize: 120, 
    fontWeight: '300', // 纖細的字體更有現代感
    color: '#2D3436',
  },
  buttonRow: { 
    flexDirection: 'row', 
    gap: 40,
  },
  circleButton: {
    width: 80,
    height: 80,
    borderRadius: 40, // 圓形按鈕
    justifyContent: 'center',
    alignItems: 'center',
    // 陰影效果 (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    // 陰影效果 (Android)
    elevation: 5,
  },
  plusBtn: {
    backgroundColor: '#00B894', // 翠綠色
  },
  minusBtn: {
    backgroundColor: '#FF7675', // 珊瑚紅
  },
  buttonText: {
    fontSize: 35,
    color: 'white',
    fontWeight: 'bold',
  }
});