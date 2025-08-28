import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// --- UI Color and Styling Constants ---
// Copied from LoginPage.jsx to maintain consistent theming
const PRIMARY_COLOR = '#e29119ff';
const TEXT_PRIMARY_COLOR = '#1e293b'; // slate-800
const TEXT_SECONDARY_COLOR = '#6b7280'; // gray-500
const BORDER_COLOR = '#3b82f6'; // blue-500 from LoginPage
const BG_COLOR = '#f0f2f5';
const CARD_BG_COLOR = '#ffffff'; // white
const SUCCESS_COLOR = '#22c55e'; // green-500
const DESTRUCTIVE_COLOR = '#ef9744ff'; // red-500
const INFO_COLOR = '#f07e3cff'; // blue-500
const WARNING_COLOR = '#f59e0b'; // amber-500

// --- Reusable UI Components (Copied from LoginPage.jsx) ---
const RNButton = ({ children, onPress, disabled, style, textStyle }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.rnButton, disabled && styles.rnButtonDisabled, style]}
    disabled={disabled}
  >
    <Text style={[styles.rnButtonText, textStyle]}>{children}</Text>
  </TouchableOpacity>
);

const Badge = ({ children, variant, style }) => {
  const badgeStyle = [styles.badge, style];
  const badgeTextStyle = [styles.badgeText];

  switch (variant) {
    case 'destructive':
      badgeStyle.push(styles.badgeDestructive);
      badgeTextStyle.push(styles.badgeTextDestructive);
      break;
    case 'default':
      badgeStyle.push(styles.badgeDefault);
      badgeTextStyle.push(styles.badgeTextDefault);
      break;
    case 'secondary':
      badgeStyle.push(styles.badgeSecondary);
      badgeTextStyle.push(styles.badgeTextSecondary);
      break;
    case 'outline':
      badgeStyle.push(styles.badgeOutline);
      badgeTextStyle.push(styles.badgeTextOutline);
      break;
    case 'success':
      badgeStyle.push(styles.badgeSuccess);
      badgeTextStyle.push(styles.badgeTextSuccess);
      break;
    case 'info':
      badgeStyle.push(styles.badgeInfo);
      badgeTextStyle.push(styles.badgeTextInfo);
      break;
    case 'warning':
      badgeStyle.push(styles.badgeWarning);
      badgeTextStyle.push(styles.badgeTextWarning);
      break;
    default:
      badgeStyle.push(styles.badgeDefault);
      badgeTextStyle.push(styles.badgeTextDefault);
  }

  return (
    <View style={badgeStyle}>
      <Text style={badgeTextStyle}>{children}</Text>
    </View>
  );
};

// --- ProfileScreen Component ---
const ProfileScreen = ({ user, handleLogout }) => (
  <ScrollView contentContainerStyle={styles.profileContainer}>
    {/* Profile Header */}
    <View style={styles.profileHeader}>
      <View style={styles.avatarContainer}>
        <Icon name="account-circle" size={100} color={TEXT_PRIMARY_COLOR} style={styles.profileAvatarIcon} />
      </View>
      <Text style={styles.profileName}>{user.name}</Text>
      <Badge variant="default" style={styles.roleBadge}>
        <Text style={{color: PRIMARY_COLOR, fontWeight: 'bold'}}>{user.label ? user.label.toUpperCase() : 'USER'}</Text>
      </Badge>
    </View>

    {/* Account Information Section */}
    <View style={styles.infoCard}>
      <Text style={styles.cardTitle}>Account Information</Text>
      <View style={styles.infoItem}>
        <Icon name="email-outline" size={22} color={PRIMARY_COLOR} style={styles.infoIcon} />
        <View style={styles.infoTextGroup}>
          <Text style={styles.infoLabel}>Email Address</Text>
          <Text style={styles.infoValue}>{user.email || 'johndoe@example.com'}</Text>
        </View>
      </View>
      <View style={styles.infoItem}>
        <Icon name="phone-outline" size={22} color={PRIMARY_COLOR} style={styles.infoIcon} />
        <View style={styles.infoTextGroup}>
          <Text style={styles.infoLabel}>Phone Number</Text>
          <Text style={styles.infoValue}>{user.phone || '+1 (555) 123-4567'}</Text>
        </View>
      </View>
    </View>

    {/* Professional Details Section */}
    <View style={styles.infoCard}>
      <Text style={styles.cardTitle}>Professional Details</Text>
      <View style={styles.infoItem}>
        <Icon name="identifier" size={22} color={PRIMARY_COLOR} style={styles.infoIcon} />
        <View style={styles.infoTextGroup}>
          <Text style={styles.infoLabel}>User ID</Text>
          <Text style={styles.infoValue}>{user.id || 'N/A'}</Text>
        </View>
      </View>
      <View style={styles.infoItem}>
        <Icon name="factory" size={22} color={PRIMARY_COLOR} style={styles.infoIcon} />
        <View style={styles.infoTextGroup}>
          <Text style={styles.infoLabel}>Department</Text>
          <Text style={styles.infoValue}>{user.department || 'Construction'}</Text>
        </View>
      </View>
      <View style={styles.infoItem}>
        <Icon name="account-details-outline" size={22} color={PRIMARY_COLOR} style={styles.infoIcon} />
        <View style={styles.infoTextGroup}>
          <Text style={styles.infoLabel}>Permissions Level</Text>
          <Text style={styles.infoValue}>
            {user.permissions || 'Standard Access'}
          </Text>
        </View>
      </View>
    </View>

    {/* Settings and Actions Section (can be expanded) */}
    <View style={styles.infoCard}>
      <Text style={styles.cardTitle}>Settings & Actions</Text>
      <TouchableOpacity style={styles.actionItem}>
        <Icon name="cog-outline" size={22} color={TEXT_PRIMARY_COLOR} style={styles.actionIcon} />
        <Text style={styles.actionText}>Edit Profile</Text>
        <Icon name="chevron-right" size={20} color={TEXT_SECONDARY_COLOR} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionItem}>
        <Icon name="key-outline" size={22} color={TEXT_PRIMARY_COLOR} style={styles.actionIcon} />
        <Text style={styles.actionText}>Change Password</Text>
        <Icon name="chevron-right" size={20} color={TEXT_SECONDARY_COLOR} />
      </TouchableOpacity>
    </View>

    {/* Logout Button */}
    <RNButton
      onPress={handleLogout}
      style={styles.logoutButton}
      textStyle={styles.logoutButtonText}
    >
      LOGOUT
    </RNButton>
  </ScrollView>
);

const styles = StyleSheet.create({
  profileContainer: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: BG_COLOR,
    alignItems: 'center',
  },
  profileHeader: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  avatarContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: CARD_BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 3,
    borderColor: PRIMARY_COLOR,
  },
  profileAvatarIcon: {
    //
  },
  profileName: {
    fontSize: 30,
    fontWeight: '700',
    color: TEXT_PRIMARY_COLOR,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  roleBadge: {
    marginTop: 12,
    paddingHorizontal: 15,
    paddingVertical: 7,
    backgroundColor: BORDER_COLOR,
  },

  infoCard: {
    width: '100%',
    backgroundColor: CARD_BG_COLOR,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT_PRIMARY_COLOR,
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
    paddingBottom: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoIcon: {
    marginRight: 15,
  },
  infoTextGroup: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: TEXT_SECONDARY_COLOR,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: TEXT_PRIMARY_COLOR,
  },

  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
  },
  actionItemLast: {
    borderBottomWidth: 0,
  },
  actionIcon: {
    marginRight: 15,
    color: TEXT_PRIMARY_COLOR,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: TEXT_PRIMARY_COLOR,
    fontWeight: '500',
  },

  logoutButton: {
    width: '100%',
    backgroundColor: DESTRUCTIVE_COLOR,
    marginTop: 30,
    paddingVertical: 15,
    borderRadius: 10,
    shadowColor: DESTRUCTIVE_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },

  // Reusable component styles
  rnButton: {
    borderRadius: 10, // Match login page
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rnButtonText: {
    fontSize: 18, // Match login page
    fontWeight: 'bold', // Match login page
  },
  rnButtonDisabled: {
    opacity: 0.6,
  },
  rnButtonIcon: {
    marginRight: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    minWidth: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  badgeDestructive: {
    backgroundColor: DESTRUCTIVE_COLOR,
  },
  badgeTextDestructive: {
    color: '#ffffff',
  },
  badgeDefault: {
    backgroundColor: BORDER_COLOR,
  },
  badgeTextDefault: {
    color: TEXT_PRIMARY_COLOR,
  },
  badgeSecondary: {
    backgroundColor: '#e2e8f0',
  },
  badgeTextSecondary: {
    color: '#0f172a',
  },
  badgeOutline: {
    backgroundColor: 'transparent',
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  badgeTextOutline: {
    color: '#0f172a',
  },
  badgeSuccess: {
    backgroundColor: SUCCESS_COLOR,
  },
  badgeTextSuccess: {
    color: '#ffffff',
  },
  badgeInfo: {
    backgroundColor: INFO_COLOR,
  },
  badgeTextInfo: {
    color: '#ffffff',
  },
  badgeWarning: {
    backgroundColor: WARNING_COLOR,
  },
  badgeTextWarning: {
    color: '#ffffff',
  },
});

export default ProfileScreen;