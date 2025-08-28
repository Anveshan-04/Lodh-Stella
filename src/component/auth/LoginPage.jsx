import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  FlatList,
  Alert,
  SafeAreaView,
  ImageBackground,

} from 'react-native';

// Import Icon from react-native-vector-icons specifically for MaterialCommunityIcons
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation
import { AppRegistry } from 'react-native';
import { ConstructionApp } from '../ConstructionApp';
import Logo from '../../assets/Logo.png'; // Ensure the path to your logo is correct




// --- Custom Component Replacements (Simplified for React Native) ---
const RNButton = ({ children, onPress, style, textStyle }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.button, style]}

  >
    <Text style={[styles.buttonText, textStyle]}>{children}</Text>
  </TouchableOpacity>
);

// RNInput with left-side icon
const RNInput = ({ value, onChangeText, placeholder, keyboardType, secureTextEntry, style, iconName, ...rest }) => (
  <View style={[styles.inputContainer, style]}>
    {/* Left-side icon using MaterialCommunityIcons */}
    {iconName && <Icon name={iconName} size={20} color="#6b7280" style={styles.inputIconLeft} />}
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
      placeholderTextColor="#6b7280"
      autoCapitalize="none"
      {...rest}
    />
  </View>
);

const RNLabel = ({ children, style }) => (
  <Text style={[styles.label, style]}>
    {children}
  </Text>
);

// Custom Select Component - Modified for "X" icons as per image_39306e.png
const RNSelect = ({ value, onValueChange, placeholder, options, style }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const selectedLabel = options.find(option => option.value === value)?.label || placeholder;

  const handleClear = () => {
    onValueChange('');
  };

  return (
    <View style={[styles.selectWrapper, style]}>
      <TouchableOpacity
        style={styles.selectTrigger}
        onPress={() => setModalVisible(true)}
      >
        {/* Left-side 'X' icon from the image (using 'close-circle-outline') */}
        <Icon name="close-circle-outline" size={20} color="#6b7280" style={styles.inputIconLeft} />
        <Text style={value ? styles.selectValue : styles.selectPlaceholder}>
          {selectedLabel}
        </Text>
        {/* Right-side 'X' icon from the image, potentially for clear or another purpose */}
        {value ? (
          <TouchableOpacity onPress={handleClear} style={styles.selectClearIcon}>
            <Icon name="close-circle" size={20} color="#6b7280" />
          </TouchableOpacity>
        ) : (
          <Icon name="close-circle-outline" size={20} color="#6b7280" style={styles.selectRightIcon} />
        )}
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setModalVisible(false)}
        >
          <View style={styles.selectContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.selectItem}
                  onPress={() => {
                    onValueChange(item.value);
                    setModalVisible(false);
                  }}
                >
                  <View style={styles.selectItemInner}>
                    <Icon name={item.iconName} size={20} color="#e29119ff" style={styles.selectItemIcon} />
                    <Text style={styles.selectItemText}>{item.label}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

// --- ROLES Data (Updated with react-native-vector-icons names) ---
const ROLES = [
  { value: 'project-manager', label: 'Project Manager', iconName: 'domain' },
  { value: 'cm', label: 'Construction Manager', iconName: 'hard-hat' },
  { value: 'departmental-head', label: 'Departmental Head', iconName: 'account-group' },
  { value: 'tower-incharge', label: 'Tower Incharge', iconName: 'office-building' },
  { value: 'billing-engineer', label: 'Billing Engineer', iconName: 'account-multiple' },
  { value: 'site-engineer', label: 'Site Engineer', iconName: 'safety-goggles' },
  { value: 'quality-engineer', label: 'Quality Engineer', iconName: 'shield-check' },
  { value: 'safety-officer', label: 'Safety Officer', iconName: 'shield-alert' },
  { value: 'store-keeper', label: 'Store Keeper', iconName: 'warehouse' },
  { value: 'camp-boss', label: 'Camp Boss', iconName: 'campfire' },
];

// --- Main LoginPage Component ---
const LoginPage = () => { // Remove onLogin prop as it's not used directly here anymore
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation(); // Initialize useNavigation hook

  const handleSubmit = async () => {
    // 1. Input Validation
    if (!email || !password || !role) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return; // Stop execution if fields are missing
    }

    // 2. Set Loading State
    setIsLoading(true); // Indicate that an operation is in progress

    // 3. Simulate Async Operation
    await new Promise(resolve => setTimeout(resolve, 1000)); // Waits for 1 second

    // 4. Simulate User Data Extraction
    // In a real app, 'userName' would come from your authentication response.
    const userName = email.split('@')[0]; // Extracts part before '@' from email

    // 5. Navigation
    // This is the line that performs the navigation you're asking about.
    const userRole = ROLES.find(r => r.value === role)?.label || 'Guest'; // Get the label from the value
    navigation.navigate('Dashboard', { user: { name: userName, role: role, label: userRole } }); // Navigates to DashboardScreen and passes a proper user object.

    // 6. Reset Loading State
    setIsLoading(false); // Hide loading indicator
};

  return (
    <ImageBackground
      source={require('./../../assets/Logo_p.png')} // Ensure the path to your background image is correct
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerSection}>
          <Text style={styles.combinedTitle}>
            <Text style={styles.mainTitleBold}>Log In</Text>
            {/* <Text style={styles.mainTitleRegular}> to your</Text>
            {'\n'}
            <Text style={styles.mainTitleRegular}>Account</Text> */}
          </Text>

        </View>

        <View style={styles.formContent}>
          <RNInput
            placeholder="Jamethomas@mail.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            iconName="email-outline" // MaterialCommunityIcons icon name
            style={styles.loginInput}
          />

          <RNInput
            placeholder="Enter Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            iconName="lock-outline" // MaterialCommunityIcons icon name
            style={styles.loginInput}
          />

          <RNSelect
            value={role}
            onValueChange={setRole}
            placeholder="Select Your Role"
            // iconName="account-tie" // This prop is not used in RNSelect directly for the left icon, it uses 'close-circle-outline'
            options={ROLES}
            style={styles.loginInput}
          />

          <RNButton
            onPress={handleSubmit}
            // disabled={isLoading || !email || !password || !role}
            style={styles.loginButton}
            textStyle={styles.loginButtonText}
          >
            {isLoading ? 'Logging In...' : 'Submit'}
          </RNButton>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

// --- StyleSheet for React Native Styling ---
const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 80,
    justifyContent: 'flex-start',
  },
  headerSection: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  combinedTitle: {
    fontSize: 32,
    lineHeight: 38,
    textAlign: 'center',
  },
  mainTitleBold: {
    fontWeight: 'bold',
    color: '#e29119ff',
  },
  mainTitleRegular: {
    fontWeight: 'normal',
    color: '#1e293b',
  },
  subDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 10,
    textAlign: 'center',
  },
  formContent: {
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#3b82f6',
    borderWidth: 1,
    borderRadius: 10,
    height: 50,
    marginBottom: 20,
    paddingHorizontal: 15,
    width: '100%',
  },
  inputIconLeft: { // Style for left-aligned icon in inputs and select
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
  },
  loginInput: {
    // This style is applied to the RNInput's container (inputContainer) and RNSelect's wrapper (selectWrapper)
  },
  loginButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#e29119ff',
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 0,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
  },
  selectWrapper: {
    width: '100%',
    marginBottom: 20,
  },
  selectTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#3b82f6',
    borderWidth: 1,
    borderRadius: 10,
    height: 50,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  selectValue: {
    flex: 1,
    color: '#1e293b',
    fontSize: 16,
    marginLeft: 0,
  },
  selectPlaceholder: {
    flex: 1,
    color: '#6b7280',
    fontSize: 16,
    marginLeft: 0,
  },
  selectClearIcon: {
    paddingLeft: 10,
  },
  selectRightIcon: {
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  selectContent: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 8,
    maxHeight: '70%',
    width: '80%',
    padding: 8,
  },
  selectItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  selectItemInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectItemIcon: {
    marginRight: 8,
  },
  selectItemText: {
    fontSize: 16,
    color: '#1e293b',
  },
});

export default LoginPage;
