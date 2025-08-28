// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   StyleSheet,
//   Modal,
//   SafeAreaView, // Good for header on iOS
//   Platform, // Import Platform for OS specific styling
// } from 'react-native';

// import { useNavigation } from '@react-navigation/native';
// // Removed: import { useTheme } from '@react-navigation/native';
// // Removed: import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // For icons
// import { AppSidebar } from '../layout/AppSidebar'; // Assuming this is the sidebar component


// // --- Reusable UI Components (Minimal versions for this example) ---
// // You would ideally define these in shared /components/ui files

// const RNButton = ({ children, onPress, disabled, style, textStyle }) => (
//   <TouchableOpacity
//     onPress={onPress}
//     style={[styles.rnButton, disabled && styles.rnButtonDisabled, style]}
//     disabled={disabled}
//   >
//     <Text style={[styles.rnButtonText, textStyle]}>{children}</Text>
//   </TouchableOpacity>
// );

// const Badge = ({ children, variant, style }) => {
//   const badgeStyle = [styles.badge, style];
//   const badgeTextStyle = [styles.badgeText];

//   switch (variant) {
//     case 'destructive':
//       badgeStyle.push(styles.badgeDestructive);
//       badgeTextStyle.push(styles.badgeTextDestructive);
//       break;
//     case 'construction':
//       badgeStyle.push(styles.badgeConstruction);
//       badgeTextStyle.push(styles.badgeTextConstruction);
//       break;
//     case 'default':
//       badgeStyle.push(styles.badgeDefault);
//       badgeTextStyle.push(styles.badgeTextDefault);
//       break;
//     case 'secondary':
//       badgeStyle.push(styles.badgeSecondary);
//       badgeTextStyle.push(styles.badgeTextSecondary);
//       break;
//     case 'outline':
//       badgeStyle.push(styles.badgeOutline);
//       badgeTextStyle.push(styles.badgeTextOutline);
//       break;
//     case 'success':
//       badgeStyle.push(styles.badgeSuccess);
//       badgeTextStyle.push(styles.badgeTextSuccess);
//       break;
//     case 'info':
//       badgeStyle.push(styles.badgeInfo);
//       badgeTextStyle.push(styles.badgeTextInfo);
//       break;
//     case 'warning':
//       badgeStyle.push(styles.badgeWarning);
//       badgeTextStyle.push(styles.badgeTextWarning);
//       break;
//     default:
//       badgeStyle.push(styles.badgeDefault);
//       badgeTextStyle.push(styles.badgeTextDefault);
//   }

//   return (
//     <View style={badgeStyle}>
//       <Text style={badgeTextStyle}>{children}</Text>
//     </View>
//   );
// };


// export const DashboardHeader = ({ onMenuPress, isSidebarCollapsed, showMenuButton }) => {
//   const navigation = useNavigation();

//   const [isSearchActive, setIsSearchActive] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const [isNotificationsModalVisible, setIsNotificationsModalVisible] = useState(false);
//   const [isProfileModalVisible, setIsProfileModalVisible] = useState(false);

//   const notifications = [
//     { id: '1', message: 'New task assigned: "Structural Inspection"', time: '5m ago', variant: 'info' },
//     { id: '2', message: 'Material delivery confirmed for cement', time: '1h ago', variant: 'success' },
//     { id: '3', message: 'Safety incident reported in Section B', time: '3h ago', variant: 'destructive' },
//     { id: '4', message: 'DPR for Tower C submitted', time: 'Yesterday', variant: 'default' },
//   ];

//   const userProfile = {
//     name: 'Jane Doe',
//     role: 'Project Manager',
//     avatar: 'https://via.placeholder.com/40',
//   };

//   const handleSearch = () => {
//     console.log('Searching for:', searchText);
//   };

//   const handleNotificationPress = (notificationId) => {
//     console.log('Notification pressed:', notificationId);
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.header}>
//         {/* Left Section: Menu Button and Search */}
//         <View style={styles.leftSection}>
//           {showMenuButton && (
//             <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
//               <Icon name={isSidebarCollapsed ? 'menu' : 'close'} size={24} color={styles.menuIcon.color} />
//             </TouchableOpacity>
//           )}

//           <View style={[styles.searchContainer, isSearchActive && styles.searchContainerActive]}>
//             <Icon name="magnify" size={20} color={styles.searchIcon.color} style={styles.searchIcon} />
//             <TextInput
//               style={styles.searchInput}
//               placeholder="Search..."
//               placeholderTextColor={styles.placeholderText.color}
//               value={searchText}
//               onChangeText={setSearchText}
//               onFocus={() => setIsSearchActive(true)}
//               onBlur={() => setIsSearchActive(false)}
//               onSubmitEditing={handleSearch}
//             />
//             {isSearchActive && searchText.length > 0 && (
//               <TouchableOpacity onPress={() => setSearchText('')} style={styles.clearSearchButton}>
//                 <Icon name="close-circle" size={16} color={styles.clearSearchIcon.color} />
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>

//         {/* Right Section: Actions and Profile */}
//         <View style={styles.rightSection}>
//           {/* Notifications */}
//           <TouchableOpacity onPress={() => setIsNotificationsModalVisible(true)} style={styles.iconButton}>
//             <Icon name="bell-outline" size={24} color={styles.iconPrimary.color} />
//             {notifications.length > 0 && (
//               <View style={styles.notificationBadge}>
//                 <Text style={styles.notificationBadgeText}>{notifications.length}</Text>
//               </View>
//             )}
//           </TouchableOpacity>

//           {/* Profile */}
//           <TouchableOpacity onPress={() => setIsProfileModalVisible(true)} style={styles.profileButton}>
//             <Icon name="account-circle" size={32} color={styles.profileIcon.color} />
//           </TouchableOpacity>
//         </View>

//         {/* Notifications Modal */}
//         <Modal
//           animationType="fade"
//           transparent={true}
//           visible={isNotificationsModalVisible}
//           onRequestClose={() => setIsNotificationsModalVisible(false)}
//         >
//           <TouchableOpacity
//             style={styles.modalOverlay}
//             activeOpacity={1}
//             onPressOut={() => setIsNotificationsModalVisible(false)}
//           >
//             <View style={[styles.notificationsModal, Platform.OS === 'web' && styles.notificationsModalWeb]}>
//               <Text style={styles.modalTitle}>Notifications</Text>
//               {notifications.length > 0 ? (
//                 notifications.map((notification) => (
//                   <TouchableOpacity
//                     key={notification.id}
//                     style={styles.notificationItem}
//                     onPress={() => handleNotificationPress(notification.id)}
//                   >
//                     <Text style={styles.notificationMessage}>{notification.message}</Text>
//                     <View style={styles.notificationFooter}>
//                       <Text style={styles.notificationTime}>{notification.time}</Text>
//                       <Badge variant={notification.variant}>{notification.variant}</Badge>
//                     </View>
//                   </TouchableOpacity>
//                 ))
//               ) : (
//                 <Text style={styles.noNotificationsText}>No new notifications.</Text>
//               )}
//               <RNButton
//                 onPress={() => setIsNotificationsModalVisible(false)}
//                 style={styles.closeModalButton}
//                 textStyle={styles.closeModalButtonText}
//               >
//                 Close
//               </RNButton>
//             </View>
//           </TouchableOpacity>
//         </Modal>

//         {/* Profile Modal */}
//         <Modal
//           animationType="fade"
//           transparent={true}
//           visible={isProfileModalVisible}
//           onRequestClose={() => setIsProfileModalVisible(false)}
//         >
//           <TouchableOpacity
//             style={styles.modalOverlay}
//             activeOpacity={1}
//             onPressOut={() => setIsProfileModalVisible(false)}
//           >
//             <View style={[styles.profileModal, Platform.OS === 'web' && styles.profileModalWeb]}>
//               <View style={styles.profileModalHeader}>
//                 {/* *** CRITICAL DEBUGGING POINT *** */}
//                 {/* Temporarily add these logs to verify the style object */}
//                 {/*
//                 {(() => {
//                   console.log('styles.profileIconLarge:', styles.profileIconLarge);
//                   if (styles.profileIconLarge) {
//                     console.log('styles.profileIconLarge.color:', styles.profileIconLarge.color);
//                   }
//                 })()}
//                 */}
//                 <Icon name="account-circle" size={48} color={styles.profileIconLarge.color} style={styles.profileModalAvatar} />
//                 <View>
//                   <Text style={styles.profileModalName}>{userProfile.name}</Text>
//                   <Text style={styles.profileModalRole}>{userProfile.role}</Text>
//                 </View>
//               </View>
//               <RNButton
//                 onPress={() => {
//                   console.log('View Profile clicked');
//                   setIsProfileModalVisible(false);
//                 }}
//                 style={styles.profileOptionButton}
//                 textStyle={styles.profileOptionButtonText}
//               >
//                 View Profile
//               </RNButton>
//               <RNButton
//                 onPress={() => {
//                   console.log('Settings clicked');
//                   setIsProfileModalVisible(false);
//                 }}
//                 style={styles.profileOptionButton}
//                 textStyle={styles.profileOptionButtonText}
//               >
//                 Settings
//               </RNButton>
//               <RNButton
//                 onPress={() => {
//                   console.log('Logout clicked');
//                   setIsProfileModalVisible(false);
//                 }}
//                 style={styles.profileLogoutButton}
//                 textStyle={styles.profileLogoutButtonText}
//               >
//                 Logout
//               </RNButton>
//             </View>
//           </TouchableOpacity>
//         </Modal>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     backgroundColor: '#ffffff',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0',
//     backgroundColor: '#ffffff',
//   },
//   leftSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//   },
//   rightSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   menuButton: {
//     padding: 8,
//     marginRight: 10,
//     borderRadius: 8,
//   },
//   menuIcon: {
//     color: '#0f172a',
//   },

//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f1f5f9',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     flex: 1,
//     maxWidth: 400,
//     minWidth: 150,
//   },
//   searchContainerActive: {
//     borderColor: '#3b82f6',
//     borderWidth: 1,
//   },
//   searchIcon: {
//     color: '#64748b',
//     marginRight: 8,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 14,
//     color: '#0f172a',
//     ...Platform.select({
//       web: {
//         outlineStyle: 'none',
//       },
//     }),
//   },
//   placeholderText: {
//     color: '#6b7280',
//   },
//   clearSearchButton: {
//     marginLeft: 8,
//   },
//   clearSearchIcon: {
//     color: '#64748b',
//   },

//   iconButton: {
//     padding: 8,
//     borderRadius: 9999,
//     marginLeft: 8,
//     position: 'relative',
//   },
//   iconPrimary: {
//     color: '#0f172a',
//   },
//   notificationBadge: {
//     position: 'absolute',
//     top: 0,
//     right: 0,
//     backgroundColor: '#ef4444',
//     borderRadius: 9999,
//     minWidth: 18,
//     height: 18,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1.5,
//     borderColor: '#ffffff',
//   },
//   notificationBadgeText: {
//     color: '#ffffff',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   profileButton: {
//     marginLeft: 16,
//     padding: 4,
//     borderRadius: 9999,
//   },
//   profileIcon: {
//     color: '#0b2247',
//   },
//   profileAvatar: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     ...Platform.select({
//       web: {
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//       },
//     }),
//   },
//   notificationsModal: {
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     width: '90%',
//     maxWidth: 400,
//     padding: 20,
//     ...Platform.select({
//       web: {
//         position: 'absolute',
//         top: 60,
//         right: 20,
//         width: 350,
//         padding: 16,
//       },
//     }),
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#0f172a',
//     marginBottom: 16,
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0',
//     paddingBottom: 10,
//   },
//   notificationItem: {
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderColor: '#f1f5f9',
//   },
//   notificationItemLast: {
//     borderBottomWidth: 0,
//   },
//   notificationMessage: {
//     fontSize: 14,
//     color: '#0f172a',
//     marginBottom: 4,
//   },
//   notificationFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   notificationTime: {
//     fontSize: 12,
//     color: '#64748b',
//   },
//   noNotificationsText: {
//     fontSize: 14,
//     color: '#64748b',
//     textAlign: 'center',
//     paddingVertical: 20,
//   },
//   closeModalButton: {
//     marginTop: 20,
//     backgroundColor: '#f1f5f9',
//   },
//   closeModalButtonText: {
//     color: '#0f172a',
//   },

//   profileModal: {
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     width: '90%',
//     maxWidth: 300,
//     padding: 20,
//     ...Platform.select({
//       web: {
//         position: 'absolute',
//         top: 60,
//         right: 16,
//         width: 250,
//         padding: 16,
//       },
//     }),
//   },
//   profileModalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0',
//     paddingBottom: 10,
//   },
//   profileModalAvatar: {
//     marginRight: 12,
//   },
//   // *** THIS IS THE CRITICAL DEFINITION ***
//   profileIconLarge: {
//     color: '#0b2247', // Ensuring it has a color property
//   },
//   profileModalName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#0f172a',
//   },
//   profileModalRole: {
//     fontSize: 14,
//     color: '#64748b',
//   },
//   profileOptionButton: {
//     backgroundColor: '#f1f5f9',
//     marginBottom: 10,
//   },
//   profileOptionButtonText: {
//     color: '#0f172a',
//   },
//   profileLogoutButton: {
//     backgroundColor: '#ef4444',
//     marginTop: 10,
//   },
//   profileLogoutButtonText: {
//     color: '#ffffff',
//   },

//   rnButton: {
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row',
//   },
//   rnButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   rnButtonDisabled: {
//     opacity: 0.6,
//   },

//   badge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 9999,
//     minWidth: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   badgeText: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   badgeConstruction: {
//     backgroundColor: '#0b2247',
//   },
//   badgeTextConstruction: {
//     color: '#ffffff',
//   },
//   badgeDestructive: {
//     backgroundColor: '#ef4444',
//   },
//   badgeTextDestructive: {
//     color: '#ffffff',
//   },
//   badgeDefault: {
//     backgroundColor: '#e2e8f0',
//   },
//   badgeTextDefault: {
//     color: '#0f172a',
//   },
//   badgeSecondary: {
//     backgroundColor: '#e2e8f0',
//   },
//   badgeTextSecondary: {
//     color: '#0f172a',
//   },
//   badgeOutline: {
//     backgroundColor: 'transparent',
//     borderColor: '#e2e8f0',
//     borderWidth: 1,
//   },
//   badgeTextOutline: {
//     color: '#0f172a',
//   },
//   badgeSuccess: {
//     backgroundColor: '#22c55e',
//   },
//   badgeTextSuccess: {
//     color: '#ffffff',
//   },
//   badgeInfo: {
//     backgroundColor: '#3b82f6',
//   },
//   badgeTextInfo: {
//     color: '#ffffff',
//   },
//   badgeWarning: {
//     backgroundColor: '#f59e0b',
//   },
//   badgeTextWarning: {
//     color: '#ffffff',
//   },
// });

// export default DashboardHeader;