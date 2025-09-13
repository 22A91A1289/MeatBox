import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  ScrollView,
  Dimensions,
  Modal,
  Animated,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../contexts/AuthContext';
import apiService from '../services/ApiService';
import socketService from '../services/SocketService';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation, route }) => {
  const { login, isLoading } = useAuth();
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  
  // OTP state
  const [otp, setOtp] = useState(['', '', '', '']);
  const [phoneNumber, setPhoneNumber] = useState('xxxxxxx069');
  
  // Reset Password state
  const [newPassword, setNewPassword] = useState('');
  const [reenterPassword, setReenterPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showReenterPassword, setShowReenterPassword] = useState(false);
  
  // Animation for bottom sheets
  const slideAnim = useRef(new Animated.Value(height)).current;
  const otpSlideAnim = useRef(new Animated.Value(height)).current;
  const resetPasswordSlideAnim = useRef(new Animated.Value(height)).current;
  const insets = useSafeAreaInsets();
  const isFromHomeScreen = route?.params?.fromHomeScreen || false;

  // OTP input refs
  const otpInputRefs = useRef([]);

  // Animate forgot password modal
  useEffect(() => {
    if (showForgotPasswordModal) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [showForgotPasswordModal]);

  // Animate OTP modal
  useEffect(() => {
    if (showOTPModal) {
      Animated.timing(otpSlideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(otpSlideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [showOTPModal]);

  // Animate Reset Password modal
  useEffect(() => {
    if (showResetPasswordModal) {
      Animated.timing(resetPasswordSlideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(resetPasswordSlideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [showResetPasswordModal]);

  const handleLogin = async () => {
    if (!emailOrPhone || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      // Determine if input is email or phone
      const isEmail = emailOrPhone.includes('@');
      const credentials = isEmail 
        ? { email: emailOrPhone, password }
        : { phone: emailOrPhone, password };

      const response = await login(credentials);
      
      if (response.success) {
        // Set user ID for socket connection
        if (response.data.user && response.data.user.id) {
          await socketService.setUserId(response.data.user.id.toString());
          await socketService.connect();
        }
        
        // Navigation will be handled automatically by AuthContext
        console.log('✅ Login successful, user will be redirected to main app');
      } else {
        Alert.alert('Login Failed', response.error || 'Invalid credentials. Please try again.');
      }
    } catch (error) {
      Alert.alert('Login Failed', error.message || 'Login failed. Please try again.');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleBackPress = () => {
    if (isFromHomeScreen) {
      navigation.goBack();
    } else {
      // Navigate back to Onboarding2 since it's now in the navigation stack
      navigation.navigate('Onboarding2');
    }
  };

  const handleCreateAccount = () => {
    navigation.navigate('CreateAccount');
  };

  const handleForgotPassword = () => {
    setShowForgotPasswordModal(true);
  };

  const handleForgotPasswordContinue = async () => {
    if (!forgotPasswordEmail) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(forgotPasswordEmail)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiService.sendPasswordResetOTP(forgotPasswordEmail);
      
      if (response.success) {
        // Close forgot password modal and show OTP modal
        setShowForgotPasswordModal(false);
        setShowOTPModal(true);
        Alert.alert('Success', 'OTP sent to your email address');
      } else {
        Alert.alert('Error', response.error || 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', apiService.handleError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const closeForgotPasswordModal = () => {
    setShowForgotPasswordModal(false);
    setForgotPasswordEmail('');
  };

  const closeOTPModal = () => {
    setShowOTPModal(false);
    setOtp(['', '', '', '']);
  };

  const closeResetPasswordModal = () => {
    setShowResetPasswordModal(false);
    setNewPassword('');
    setReenterPassword('');
    setShowNewPassword(false);
    setShowReenterPassword(false);
  };

  const handleOTPChange = (value, index) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOTPKeyPress = (key, index) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOTPContinue = () => {
    const otpString = otp.join('');
    
    if (otpString.length !== 4) {
      Alert.alert('Error', 'Please enter the complete 4-digit code');
      return;
    }

    // Close OTP modal and show Reset Password modal
    setShowOTPModal(false);
    setShowResetPasswordModal(true);
  };

  const handleResetPasswordContinue = async () => {
    if (!newPassword || !reenterPassword) {
      Alert.alert('Error', 'Please fill in all password fields');
      return;
    }

    if (newPassword !== reenterPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    try {
      const otpString = otp.join('');
      const response = await apiService.verifyOTPAndResetPassword({
        email: forgotPasswordEmail,
        otp: otpString,
        newPassword: newPassword
      });
      
      if (response.success) {
        // Reset password successful
        closeResetPasswordModal();
        setForgotPasswordEmail('');
        setOtp(['', '', '', '']);
        
        Alert.alert(
          'Success',
          'Your password has been reset successfully! You can now login with your new password.',
          [
            {
              text: 'OK',
              onPress: () => console.log('Password reset completed'),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.error || 'Failed to reset password. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', apiService.handleError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropPress = () => {
    if (showResetPasswordModal) {
      closeResetPasswordModal();
    } else if (showOTPModal) {
      closeOTPModal();
    } else {
      closeForgotPasswordModal();
    }
  };

  const handleGoogleLogin = () => {
    Alert.alert('Google Login', 'Google authentication will be implemented next');
  };

  const handleFacebookLogin = () => {
    Alert.alert('Facebook Login', 'Facebook authentication will be implemented next');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header with back button */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
              <Ionicons name="arrow-back" size={24} color="#8B4513" />
            </TouchableOpacity>
          </View>

          {/* Meat Products Illustration */}
          <View style={styles.illustrationContainer}>
            <Image
              source={require('../assets/Login.jpg')}
              style={styles.illustration}
              resizeMode="contain"
              onError={(error) => console.log('Illustration loading error:', error)}
            />
          </View>

          {/* Welcome Message */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeTitle}>Welcome Back to MeatBox!</Text>
            <Text style={styles.welcomeSubtitle}>Fresh meat, just a tap away</Text>
          </View>

          {/* Login Form */}
          <View style={styles.form}>
            {/* Email/Phone Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color="#8B4513"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Email or Phone Number"
                  placeholderTextColor="#9CA3AF"
                  value={emailOrPhone}
                  onChangeText={setEmailOrPhone}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#8B4513"
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color="#8B4513"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity 
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>Login</Text>
              )}
            </TouchableOpacity>

            {/* Forgot Password */}
            <TouchableOpacity
              style={styles.forgotPasswordContainer}
              onPress={handleForgotPassword}
            >
              <Text style={styles.forgotPasswordText}>Forgot password ?</Text>
            </TouchableOpacity>

            {/* Create Account Link */}
            <View style={styles.createAccountContainer}>
              <Text style={styles.createAccountText}>Don't have an account? </Text>
              <TouchableOpacity onPress={handleCreateAccount}>
                <Text style={styles.createAccountLink}>Create New</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Social Login Section */}
          <View style={styles.socialLoginContainer}>
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or continue with</Text>
              <View style={styles.divider} />
            </View>

            <View style={styles.socialButtonsContainer}>
              {/* Google Login Button */}
              <TouchableOpacity style={styles.socialButton} onPress={handleGoogleLogin}>
                <Image
                  source={require('../assets/search.png')}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              {/* Facebook Login Button */}
              <TouchableOpacity style={styles.socialButton} onPress={handleFacebookLogin}>
                <Image
                  source={require('../assets/facebook.png')}
                  style={styles.socialIcon}
                />
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Modal */}
      <Modal
        visible={showForgotPasswordModal}
        transparent={true}
        animationType="none"
        onRequestClose={closeForgotPasswordModal}
      >
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <Animated.View
                style={[
                  styles.bottomSheetContainer,
                  {
                    transform: [{ translateY: slideAnim }],
                    paddingBottom: insets.bottom + 20,
                  },
                ]}
              >
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={styles.bottomSheetKeyboard}
                >
                  <View style={styles.handleBar} />
                  <View style={styles.bottomSheetContent}>
                    <Text style={styles.bottomSheetTitle}>Forgot password</Text>
                    <View style={styles.bottomSheetInstructionContainer}>
                      <Text style={styles.bottomSheetInstructionText}>
                        Enter your email for the verification process,
                      </Text>
                      <Text style={styles.bottomSheetInstructionText}>
                        we will send 4 digits code to your mobile number.
                      </Text>
                    </View>
                    <View style={styles.bottomSheetInputContainer}>
                      <TextInput
                        style={styles.bottomSheetInput}
                        placeholder="Email"
                        placeholderTextColor="#9CA3AF"
                        value={forgotPasswordEmail}
                        onChangeText={setForgotPasswordEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                      />
                    </View>
                    <TouchableOpacity
                      style={styles.bottomSheetContinueButton}
                      onPress={handleForgotPasswordContinue}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.bottomSheetContinueButtonText}>Continue</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* OTP Verification Modal */}
      <Modal
        visible={showOTPModal}
        transparent={true}
        animationType="none"
        onRequestClose={closeOTPModal}
      >
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <Animated.View
                style={[
                  styles.bottomSheetContainer,
                  {
                    transform: [{ translateY: otpSlideAnim }],
                    paddingBottom: insets.bottom + 20,
                  },
                ]}
              >
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={styles.bottomSheetKeyboard}
                >
                  <View style={styles.handleBar} />
                  <View style={styles.bottomSheetContent}>
                    <Text style={styles.bottomSheetTitle}>Enter 4 Digits Code</Text>
                    <View style={styles.bottomSheetInstructionContainer}>
                      <Text style={styles.bottomSheetInstructionText}>
                        Enter the 4 digits code that you received on
                      </Text>
                      <Text style={styles.bottomSheetInstructionText}>
                        your mobile num ending with {phoneNumber}.
                      </Text>
                    </View>
                    <View style={styles.otpContainer}>
                      {otp.map((digit, index) => (
                        <View key={index} style={styles.otpInputWrapper}>
                          <TextInput
                            ref={(ref) => (otpInputRefs.current[index] = ref)}
                            style={[
                              styles.otpInput,
                              digit ? styles.otpInputFilled : styles.otpInputEmpty
                            ]}
                            value={digit}
                            onChangeText={(value) => handleOTPChange(value, index)}
                            onKeyPress={({ nativeEvent }) => 
                              handleOTPKeyPress(nativeEvent.key, index)
                            }
                            keyboardType="numeric"
                            maxLength={1}
                            textAlign="center"
                            selectTextOnFocus
                          />
                        </View>
                      ))}
                    </View>
                    <TouchableOpacity
                      style={styles.bottomSheetContinueButton}
                      onPress={handleOTPContinue}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.bottomSheetContinueButtonText}>Continue</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Reset Password Modal */}
      <Modal
        visible={showResetPasswordModal}
        transparent={true}
        animationType="none"
        onRequestClose={closeResetPasswordModal}
      >
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <Animated.View
                style={[
                  styles.bottomSheetContainer,
                  styles.resetPasswordModal,
                  {
                    transform: [{ translateY: resetPasswordSlideAnim }],
                    paddingBottom: insets.bottom + 20,
                  },
                ]}
              >
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={styles.bottomSheetKeyboard}
                >
                  <View style={styles.handleBar} />
                  <View style={styles.bottomSheetContent}>
                    <Text style={styles.bottomSheetTitle}>Reset Password</Text>
                    <View style={styles.bottomSheetInstructionContainer}>
                      <Text style={styles.bottomSheetInstructionText}>
                        Set the new password for your account so you can
                      </Text>
                      <Text style={styles.bottomSheetInstructionText}>
                        login and access all the features.
                      </Text>
                    </View>

                    {/* New Password Input */}
                    <View style={styles.bottomSheetInputContainer}>
                      <View style={styles.passwordInputWrapper}>
                        <TextInput
                          style={styles.passwordInput}
                          placeholder="New Password"
                          placeholderTextColor="#9CA3AF"
                          value={newPassword}
                          onChangeText={setNewPassword}
                          secureTextEntry={!showNewPassword}
                          autoCapitalize="none"
                          autoCorrect={false}
                        />
                        <TouchableOpacity
                          onPress={() => setShowNewPassword(!showNewPassword)}
                          style={styles.passwordEyeIcon}
                        >
                          <Ionicons
                            name={showNewPassword ? 'eye-outline' : 'eye-off-outline'}
                            size={20}
                            color="#9CA3AF"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    {/* Re-enter Password Input */}
                    <View style={styles.bottomSheetInputContainer}>
                      <View style={styles.passwordInputWrapper}>
                        <TextInput
                          style={styles.passwordInput}
                          placeholder="Re-enter Password"
                          placeholderTextColor="#9CA3AF"
                          value={reenterPassword}
                          onChangeText={setReenterPassword}
                          secureTextEntry={!showReenterPassword}
                          autoCapitalize="none"
                          autoCorrect={false}
                        />
                        <TouchableOpacity
                          onPress={() => setShowReenterPassword(!showReenterPassword)}
                          style={styles.passwordEyeIcon}
                        >
                          <Ionicons
                            name={showReenterPassword ? 'eye-outline' : 'eye-off-outline'}
                            size={20}
                            color="#9CA3AF"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.resetPasswordButton}
                      onPress={handleResetPasswordContinue}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.resetPasswordButtonText}>Reset Password</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    marginBottom: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF5F5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  illustration: {
    width: 200,
    height: 150,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#8B4513',
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  form: {
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    paddingVertical: 0,
  },
  eyeIcon: {
    padding: 4,
  },
  loginButton: {
    backgroundColor: '#8B4513',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#8B4513',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  createAccountContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  createAccountText: {
    color: '#6B7280',
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  createAccountLink: {
    color: '#E74C3C',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  socialLoginContainer: {
    marginTop: 10,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    color: '#6B7280',
    fontSize: 14,
    marginHorizontal: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  socialIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  socialButtonText: {
    color: '#374151',
    fontSize: 15,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },

  // Bottom Sheet Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    minHeight: height * 0.5,
    maxHeight: height * 0.8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },
  bottomSheetKeyboard: {
    flex: 1,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  bottomSheetContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  bottomSheetTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  bottomSheetInstructionContainer: {
    marginBottom: 32,
  },
  bottomSheetInstructionText: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  bottomSheetInputContainer: {
    marginBottom: 20,
  },
  bottomSheetInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1F2937',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  bottomSheetContinueButton: {
    backgroundColor: '#B85450',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#B85450',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  bottomSheetContinueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },

  // OTP Verification Styles
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  otpInputWrapper: {
    width: 60,
    height: 60,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderRadius: 50,
    fontSize: 24,
    fontWeight: '700',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  otpInputEmpty: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    color: '#9CA3AF',
  },
  otpInputFilled: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#B85450',
    color: '#B85450',
  },

  // Reset Password Styles
  passwordInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
    paddingVertical: 0,
    minHeight: 24,
  },
  passwordEyeIcon: {
    padding: 8,
    marginLeft: 8,
  },
  resetPasswordButton: {
    backgroundColor: '#B85450',
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#B85450',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  resetPasswordButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  resetPasswordModal: {
    minHeight: height * 0.7,
    maxHeight: height * 0.9,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
});

export default LoginScreen;
