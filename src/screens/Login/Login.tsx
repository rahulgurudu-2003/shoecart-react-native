import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
  StatusBar,
  Alert,
  Keyboard,
} from 'react-native';
import { Image } from 'expo-image';
import { Text } from 'react-native-paper';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { login, registerUser, resetPassword, UserRole } from '../../redux/slices/AuthSlice';
import { colors } from '../../theme/colors';
import { spacing, normalize } from '../../theme/spacing';
import { Feather } from '@expo/vector-icons';

export const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const registeredUsers = useAppSelector(state => state.auth.registeredUsers);

  const [step, setStep] = useState<'login' | 'role' | 'forgot'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [error, setError] = useState('');


  const [forgotEmail, setForgotEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [secureForgotEntry, setSecureForgotEntry] = useState(true);

  const handleLogin = () => {
    Keyboard.dismiss();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setError('Please enter your full name');
      return;
    }
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    const emailKey = trimmedEmail.toLowerCase();
    const existingUser = registeredUsers[emailKey];

    if (existingUser) {

      if (existingUser.password === password) {

        dispatch(
          login({
            email: existingUser.email,
            role: existingUser.role,
          })
        );
      } else {
        setError('Incorrect password. Please try again or tap "Forgot Password?" to reset.');
      }
    } else {

      setStep('role');
    }
  };

  const handleRoleSelection = (role: UserRole) => {
    Keyboard.dismiss();
    dispatch(
      registerUser({
        email: email.trim(),
        password: password,
        role: role,
        fullName: fullName.trim(),
      })
    );
  };

  const handleResetPassword = () => {
    Keyboard.dismiss();
    const trimmedEmail = forgotEmail.trim();
    if (!trimmedEmail) {
      setError('Please enter your email');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!newPassword.trim()) {
      setError('Please enter a new password');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    const emailKey = trimmedEmail.toLowerCase();
    if (!registeredUsers[emailKey]) {
      setError('This email is not registered. Try logging in first to create an account.');
      return;
    }

    dispatch(
      resetPassword({
        email: trimmedEmail,
        newPassword: newPassword,
      })
    );

    setError('');
    Alert.alert(
      'Password Reset Successful',
      'Your password has been updated. Please log in with your new credentials.',
      [
        {
          text: 'OK',
          onPress: () => {
            setEmail(trimmedEmail);
            setPassword('');
            setStep('login');
          },
        },
      ]
    );
  };


  const renderLoginStep = () => {
    return (
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.headerContainer}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/logo.png')}
              style={styles.logoImage}
              contentFit="cover"
              transition={200}
            />
          </View>
          <Text style={styles.title}>Shoe Cart</Text>
          <Text style={styles.subtitle}>Welcome back! Please login to continue.</Text>
        </View>


        <View style={styles.formContainer}>

          <Text style={styles.inputLabel}>Full Name</Text>
          <View style={styles.inputWrapper}>
            <Feather name="user" size={20} color={colors.primary} style={styles.leftIcon} />
            <RNTextInput
              style={styles.input}
              placeholder="John Deo"
              placeholderTextColor={colors.textMuted}
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                setError('');
              }}
              autoCapitalize="words"
              autoCorrect={false}
            />
          </View>


          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputWrapper}>
            <Feather name="mail" size={20} color={colors.primary} style={styles.leftIcon} />
            <RNTextInput
              style={styles.input}
              placeholder="rahul@shoecart.com"
              placeholderTextColor={colors.textMuted}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setError('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>


          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <Feather name="lock" size={20} color={colors.primary} style={styles.leftIcon} />
            <RNTextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={colors.textMuted}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setError('');
              }}
              secureTextEntry={secureTextEntry}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              onPress={() => setSecureTextEntry(!secureTextEntry)}
              style={styles.rightIcon}
              activeOpacity={0.7}
            >
              <Feather
                name={secureTextEntry ? 'eye-off' : 'eye'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}


          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
              setForgotEmail(email);
              setNewPassword('');
              setError('');
              setStep('forgot');
            }}
            activeOpacity={0.7}
            style={styles.forgotPasswordClickBtn}
          >
            <Text style={styles.footerText}>
              Forgot password? <Text style={styles.footerLink}>Click here</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const renderRoleStep = () => {
    return (
      <View style={styles.roleSubContainer}>
        <View style={styles.roleHeaderBar}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
              setStep('login');
            }}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={24} color="#0F172A" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.roleScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.roleTitle}>Choose Your Role</Text>
          <Text style={styles.roleSubtitle}>Select your role to continue</Text>


          <TouchableOpacity
            style={styles.roleOptionCard}
            activeOpacity={0.9}
            onPress={() => handleRoleSelection('ADMIN')}
          >
            <Image
              source={require('../../../assets/Adminavatar.png')}
              style={styles.avatarImage}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.roleTextContainer}>
              <Text style={styles.roleCardTitle}>Admin</Text>
              <Text style={styles.roleCardDesc}>
                Manage shoes, inventory and view all orders.
              </Text>
            </View>
            <View style={styles.chevronCircle}>
              <Feather name="chevron-right" size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>


          <TouchableOpacity
            style={styles.roleOptionCard}
            activeOpacity={0.9}
            onPress={() => handleRoleSelection('USER')}
          >
            <Image
              source={require('../../../assets/Useravatar.png')}
              style={styles.avatarImage}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.roleTextContainer}>
              <Text style={styles.roleCardTitle}>User</Text>
              <Text style={styles.roleCardDesc}>
                Browse shoes, add to cart and place orders.
              </Text>
            </View>
            <View style={styles.chevronCircle}>
              <Feather name="chevron-right" size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  };

  const renderForgotStep = () => {
    return (
      <View style={styles.roleSubContainer}>
        <View style={styles.roleHeaderBar}>
          <TouchableOpacity
            onPress={() => {
              Keyboard.dismiss();
              setError('');
              setStep('login');
            }}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={24} color="#0F172A" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.forgotScrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.roleTitle}>Reset Password</Text>
          <Text style={styles.roleSubtitle}>Enter your details to reset your password</Text>

          <View style={styles.formContainer}>

            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <Feather name="mail" size={20} color={colors.primary} style={styles.leftIcon} />
              <RNTextInput
                style={styles.input}
                placeholder="rahul@shoecart.com"
                placeholderTextColor={colors.textMuted}
                value={forgotEmail}
                onChangeText={(text) => {
                  setForgotEmail(text);
                  setError('');
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>


            <Text style={styles.inputLabel}>New Password</Text>
            <View style={styles.inputWrapper}>
              <Feather name="lock" size={20} color={colors.primary} style={styles.leftIcon} />
              <RNTextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                value={newPassword}
                onChangeText={(text) => {
                  setNewPassword(text);
                  setError('');
                }}
                secureTextEntry={secureForgotEntry}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity
                onPress={() => setSecureForgotEntry(!secureForgotEntry)}
                style={styles.rightIcon}
                activeOpacity={0.7}
              >
                <Feather
                  name={secureForgotEntry ? 'eye-off' : 'eye'}
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}


            <TouchableOpacity
              style={styles.loginBtn}
              onPress={handleResetPassword}
              activeOpacity={0.85}
            >
              <Text style={styles.loginBtnText}>Save New Password</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  };

  const isRoleOrForgot = step === 'role' || step === 'forgot';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[
        styles.container,
        { backgroundColor: isRoleOrForgot ? '#F8FAFC' : '#FFFFFF' }
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={isRoleOrForgot ? '#F8FAFC' : '#FFFFFF'}
      />
      {step === 'login' && renderLoginStep()}
      {step === 'role' && renderRoleStep()}
      {step === 'forgot' && renderForgotStep()}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  headerContainer: {
    alignItems: 'center',
    width: '100%',
  },
  logoContainer: {
    width: normalize(120),
    height: normalize(120),
    borderRadius: normalize(28),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 8,
    overflow: 'hidden',
  },
  logoImage: {
    width: '112%',
    height: '112%',
  },
  title: {
    fontSize: normalize(34),
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: normalize(16),
    color: '#64748B',
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xxl,
  },
  formContainer: {
    width: '100%',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: normalize(15),
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  passwordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  forgotLinkText: {
    fontSize: normalize(14),
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: normalize(12),
    backgroundColor: '#FCFCFD',
    height: normalize(56),
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: '100%',
    color: '#0F172A',
    fontSize: normalize(16),
    paddingLeft: spacing.xs,
  },
  leftIcon: {
    marginRight: spacing.xs,
  },
  rightIcon: {
    padding: spacing.xs,
  },
  loginBtn: {
    width: '100%',
    height: normalize(56),
    borderRadius: normalize(12),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: normalize(16),
    fontWeight: '700',
  },
  errorText: {
    fontSize: normalize(13),
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  footerContainer: {
    marginTop: 4,
    padding: spacing.sm,
  },
  footerText: {
    fontSize: normalize(14),
    color: '#64748B',
  },
  footerLink: {
    fontWeight: '700',
    color: colors.primary,
  },


  roleContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  roleSubContainer: {
    flex: 1,
    width: '100%',
  },
  roleHeaderBar: {
    height: normalize(60),
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? 64 : 32,
  },
  backBtn: {
    padding: 8,
    width: normalize(44),
    height: normalize(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
    alignItems: 'center',
  },
  forgotScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 40,
  },
  roleTitle: {
    fontSize: normalize(30),
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginTop: 10,
  },
  roleSubtitle: {
    fontSize: normalize(16),
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 40,
  },
  roleOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(24),
    padding: normalize(24),
    width: '100%',
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  avatarImage: {
    width: normalize(90),
    height: normalize(90),
    borderRadius: normalize(45),
    backgroundColor: '#EEF2FF',
  },
  roleTextContainer: {
    flex: 1,
    marginLeft: 18,
    marginRight: 12,
  },
  roleCardTitle: {
    fontSize: normalize(22),
    fontWeight: '700',
    color: '#0F172A',
  },
  roleCardDesc: {
    fontSize: normalize(14),
    color: '#64748B',
    marginTop: 6,
    lineHeight: normalize(20),
  },
  chevronCircle: {
    width: normalize(44),
    height: normalize(44),
    borderRadius: normalize(22),
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotPasswordClickBtn: {
    marginTop: 12,
    alignSelf: 'center',
    paddingVertical: 4,
  },
});

export default Login;
