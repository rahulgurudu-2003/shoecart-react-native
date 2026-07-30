import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastOptions {
  title: string;
  message: string;
  type?: ToastType;
  duration?: number;
}

interface ToastContextType {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<ToastType>('success');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const translateY = useRef(new Animated.Value(-150)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const hideToast = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -150,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setVisible(false);
    });
  }, [translateY, opacity]);

  const showToast = useCallback(({ title, message, type = 'success', duration = 3000 }: ToastOptions) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setTitle(title);
    setMessage(message);
    setType(type);
    setVisible(true);

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: Platform.OS === 'ios' ? 60 : 40,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    timerRef.current = setTimeout(() => {
      hideToast();
    }, duration);
  }, [translateY, opacity, hideToast]);

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: '#F0FDF4',
          border: '#BBF7D0',
          indicator: '#22C55E',
          icon: 'check-circle' as const,
        };
      case 'error':
        return {
          bg: '#FEF2F2',
          border: '#FECACA',
          indicator: '#EF4444',
          icon: 'alert-circle' as const,
        };
      case 'warning':
        return {
          bg: '#FFFBEB',
          border: '#FDE68A',
          indicator: '#F59E0B',
          icon: 'alert-triangle' as const,
        };
      case 'info':
      default:
        return {
          bg: '#F0F9FF',
          border: '#BAE6FD',
          indicator: '#0EA5E9',
          icon: 'info' as const,
        };
    }
  };

  const currentStyles = getToastStyles();

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {visible && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              transform: [{ translateY }],
              opacity,
              backgroundColor: currentStyles.bg,
              borderColor: currentStyles.border,
            },
          ]}
        >
          {/* Vertical Color Strip indicator */}
          <View style={[styles.colorStrip, { backgroundColor: currentStyles.indicator }]} />
          
          <View style={styles.toastContent}>
            <View style={styles.iconWrapper}>
              <Feather name={currentStyles.icon} size={22} color={currentStyles.indicator} />
            </View>
            <View style={styles.textWrapper}>
              <Text style={styles.titleText}>{title}</Text>
              <Text style={styles.messageText}>{message}</Text>
            </View>
            <TouchableOpacity onPress={hideToast} style={styles.closeBtn}>
              <Feather name="x" size={18} color="#94A3B8" />
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 9999,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  colorStrip: {
    width: 6,
  },
  toastContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingLeft: 12,
    paddingRight: 10,
  },
  iconWrapper: {
    marginRight: 12,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  messageText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
    marginLeft: 8,
  },
});

export default ToastProvider;
