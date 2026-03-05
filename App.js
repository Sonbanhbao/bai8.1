import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Validate số điện thoại VN
  const validatePhone = (value) => {
    const cleaned = value.replace(/\s/g, '');
    const regex = /^(0|\+84)[0-9]{9}$/;
    return regex.test(cleaned);
  };

  // Format 093 454 43 44
  const formatPhone = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/(\d{0,3})(\d{0,3})(\d{0,4})/);

    if (match) {
      return [match[1], match[2], match[3]]
        .filter(Boolean)
        .join(' ');
    }

    return value;
  };

  const handleChangeText = (text) => {
    const formatted = formatPhone(text);
    setPhone(formatted);

    if (formatted.length > 0 && !validatePhone(formatted)) {
      setError('Số điện thoại không đúng định dạng');
    } else {
      setError('');
    }
  };

  const handleContinue = () => {
    if (!validatePhone(phone)) {
      setError('Số điện thoại không đúng định dạng');
      return;
    }

    // Chuyển sang Home
    setIsLoggedIn(true);
  };

  // Nếu đã đăng nhập → HomeScreen
  if (isLoggedIn) {
    return (
      <View style={styles.homeContainer}>
        <Text style={styles.homeText}>🎉 Chào mừng bạn đến Trang chủ!</Text>
        <Text style={styles.phoneText}>
          Số điện thoại: {phone}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setIsLoggedIn(false);
            setPhone('');
          }}
        >
          <Text style={styles.buttonText}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // SignIn Screen
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <Text style={styles.label}>Nhập số điện thoại</Text>

      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholder="Nhập số điện thoại"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={handleChangeText}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  inputError: {
    borderBottomColor: 'red',
  },
  error: {
    color: 'red',
    marginTop: 5,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#4B3DFE',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  // Home
  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#fff',
  },
  homeText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  phoneText: {
    fontSize: 16,
    marginBottom: 30,
  },
});