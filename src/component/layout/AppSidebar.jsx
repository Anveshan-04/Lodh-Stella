// AppSidebar.jsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
  Dimensions, // Import Dimensions
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


const { width } = Dimensions.get('window');
const IS_MOBILE = width < 768;

// --- Custom React Native Button (re-using from LoginPage context) ---
const RNButton = ({ children, onPress, disabled, style, textStyle }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.rnButton, disabled && styles.rnButtonDisabled, style]}
    disabled={disabled}
  >
    <Text style={[styles.rnButtonText, textStyle]}>{children}</Text>
  </TouchableOpacity>
);

// --- Define styles first ---
const styles = StyleSheet.create({
  // --- Reusable Color Definitions ---
  colorPrimary: { color: '#0b2247' },
  colorPrimaryLight: { color: '#3b82f6' },
  colorAccent: { color: '#ef4444' },
  colorAccentLight: { color: '#f87171' },
  colorSuccess: { color: '#22c55e' },
  colorInfo: { color: '#3b82f6' },
  colorWarning: { color: '#f59e0b' },
  colorBackground: { backgroundColor: '#f8fafc' },
  colorCard: { backgroundColor: '#ffffff' },
  colorBorder: { borderColor: '#e2e8f0' },
  colorForeground: { color: '#0f172a' },
  colorMutedForeground: { color: '#64748b' },
  colorSecondary: { backgroundColor: '#f1f5f9' },

  // --- Icon Colors for MODULES (These are the ones MODULES will reference) ---
  iconColorPrimary: { color: '#0b2247' },
  iconColorAccent: { color: '#ef4444' },
  iconColorSuccess: { color: '#22c55e' },
  iconColorInfo: { color: '#3b82f6' },
  iconColorPrimaryLight: { color: '#3b82f6' },
  iconColorWarning: { color: '#f59e0b' },
  iconMuted: { color: '#64748b' },
  inputIcon: { color: '#64748b' },
  profileIcon: { color: '#ffffff' },
  dropdownItemIcon: { color: '#0f172a' },
  placeholderText: { color: '#6b7280' },

  // --- Sidebar Layout ---
  sidebar: {
    backgroundColor: '#ffffff', // bg-card
    borderRightWidth: 1,
    borderColor: '#e2e8f0', // border-border
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 0 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 3, // Android shadow
    position: IS_MOBILE ? 'absolute' : 'relative', // Absolute positioning for mobile overlay
    height: '100%', // Take full height on mobile
    zIndex: 1000, // Ensure it's above other content
  },
  sidebarExpanded: {
    width: 280, // w-72 (72*4 = 288, slightly adjusted)
  },
  sidebarCollapsed: {
    width: 70, // w-18 (18*4 = 72, slightly adjusted)
  },
  // Mobile specific sidebar states
  sidebarMobileOpen: {
    left: 0,
    top: 0,
  },
  sidebarMobileClosed: {
    left: -280, // Hide off-screen
    top: 0,
  },

  // --- Header Section ---
  header: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#0b2247', // bg-primary
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logoIcon: {
    color: '#ffffff', // text-primary-foreground
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a', // text-foreground
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b', // text-muted-foreground
  },
  toggleButton: {
    padding: 8,
    borderRadius: 8,
  },
  toggleIcon: {
    color: '#64748b', // text-muted-foreground
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: 8,
  },
  userRoleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a', // text-foreground
  },
  userStatusText: {
    fontSize: 12,
    color: '#64748b', // text-muted-foreground
  },

  // --- Navigation Section ---
  navigationContainer: {
    flex: 1,
    paddingVertical: 10,
  },
  navigationContent: {
    paddingHorizontal: 16,
  },

  // Collapsed Modules (Icons Only)
  collapsedModules: {
    alignItems: 'center',
  },
  collapsedModuleButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  collapsedModuleButtonActive: {
    backgroundColor: '#f1f5f9', // bg-secondary
  },
  collapsedModuleButtonInactive: {
    // No specific background
  },
  collapsedModuleIcon: {
    // Inherits color from active/inactive styles
  },
  collapsedModuleIconActive: {
    color: '#0b2247', // text-primary
  },
  collapsedModuleIconInactive: {
    color: '#64748b', // text-muted-foreground
  },

  // Expanded Modules (Cards)
  expandedModules: {
    // No specific styles needed for container
  },
  expandedModuleButton: {
    borderRadius: 8,
    marginBottom: 8,
    overflow: 'hidden', // Ensures border radius works for children
  },
  expandedModuleButtonActive: {
    backgroundColor: '#f1f5f9', // bg-secondary
  },
  expandedModuleButtonInactive: {
    backgroundColor: 'transparent',
  },
  expandedModuleInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  expandedModuleIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandedModuleIconWrapperActive: {
    backgroundColor: '#0b2247', // bg-primary
  },
  expandedModuleIconWrapperInactive: {
    backgroundColor: '#e2e8f0', // bg-border
  },
  expandedModuleIconActive: {
    color: '#ffffff', // text-primary-foreground
  },
  expandedModuleTextContent: {
    flex: 1,
  },
  expandedModuleTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  expandedModuleTitleActive: {
    color: '#0f172a', // text-foreground
  },
  expandedModuleTitleInactive: {
    color: '#0f172a', // text-foreground
  },
  expandedModuleDescription: {
    fontSize: 12,
  },
  expandedModuleDescriptionActive: {
    color: '#64748b', // text-muted-foreground
  },
  expandedModuleDescriptionInactive: {
    color: '#64748b', // text-muted-foreground
  },

  // --- Footer Section ---
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center content when expanded
    backgroundColor: '#f1f5f9', // bg-secondary
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  logoutButtonCollapsed: {
    paddingHorizontal: 0, // No horizontal padding when collapsed
  },
  logoutIcon: {
    marginRight: 8, // space-x-2
    color: '#0f172a', // text-foreground
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a', // text-foreground
  },

  // --- RNButton (duplicated from LoginPage) ---
  rnButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row', // For icon and text
  },
  rnButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  rnButtonDisabled: {
    opacity: 0.6,
  },
});

// --- Module Data (Updated with MaterialCommunityIcons names) ---
// Now define MODULES after styles is fully defined
const MODULES = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: 'view-dashboard',
    description: 'Overview of project progress',
    color: styles.iconColorPrimary // Now styles.iconColorPrimary is defined
  },
  {
    id: 'task-management',
    title: 'Daily Task Management',
    icon: 'clipboard-list-outline',
    description: 'Create, assign tasks with due dates',
    color: styles.iconColorPrimary
  },
  {
    id: 'dpr-wpr',
    title: 'DPR/WPR Reporting',
    icon: 'file-document-outline',
    description: 'Daily site progress reporting',
    color: styles.iconColorAccent
  },
  {
    id: 'labour-attendance',
    title: 'Labour Attendance',
    icon: 'account-group-outline',
    description: 'QR/Biometrics/Manual logs',
    color: styles.iconColorSuccess
  },
  {
    id: 'material-management',
    title: 'Material Management',
    icon: 'package-variant-closed',
    description: 'Material requests and stock',
    color: styles.iconColorInfo
  },
  {
    id: 'qa-qc',
    title: 'QA/QC Features',
    icon: 'shield-check-outline',
    description: 'Quality checklists and tracking',
    color: styles.iconColorPrimaryLight
  },
  {
    id: 'safety-management',
    title: 'Safety Management',
    icon: 'alert-outline',
    description: 'Incident logging and audits',
    color: styles.iconColorWarning
  },
  {
    id: 'progress-monitoring',
    title: 'Progress Monitoring',
    icon: 'chart-bar',
    description: 'Plan vs Actual tracking',
    color: styles.iconColorAccentLight
  },
  {
    id: 'billing',
    title: 'Billing',
    icon: 'calculator',
    description: 'BOQ tracking and invoicing',
    color: styles.iconColorPrimary
  }
];


export const AppSidebar = ({
  isCollapsed,
  onToggle,
  currentModule,
  onModuleSelect,
  userRole,
  onLogout
}) => {
  const getRoleDisplayName = (role) => {
    const roleMap = {
      'project-manager': 'Project Manager',
      'cm': 'Construction Manager',
      'departmental-head': 'Departmental Head',
      'tower-incharge': 'Tower Incharge',
      'billing-engineer': 'Billing Engineer',
      'site-engineer': 'Site Engineer',
      'quality-engineer': 'Quality Engineer',
      'safety-officer': 'Safety Officer',
      'store-keeper': 'Store Keeper',
      'camp-boss': 'Camp Boss'
    };
    return roleMap[role] || role;
  };

  return (
    <View
      style={[
        styles.sidebar,
        isCollapsed ? styles.sidebarCollapsed : styles.sidebarExpanded,
        IS_MOBILE && !isCollapsed ? styles.sidebarMobileOpen : null, // Mobile overlay style
        IS_MOBILE && isCollapsed ? styles.sidebarMobileClosed : null, // Mobile hidden style
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {!isCollapsed && (
            <View style={styles.logoContainer}>
              <View style={styles.logoIconWrapper}>
                <Icon name="warehouse" size={24} color={styles.logoIcon.color} />
              </View>
              <View>
                <Text style={styles.title}>ConstructFlow</Text>
                <Text style={styles.subtitle}>Management System</Text>
              </View>
            </View>
          )}
          {/* Toggle Button - hidden on desktop when collapsed, shown for mobile */}
          {!IS_MOBILE && (
            <TouchableOpacity
              onPress={onToggle}
              style={styles.toggleButton}
            >
              {isCollapsed ?
                <Icon name="menu" size={24} color={styles.toggleIcon.color} /> :
                <Icon name="chevron-left" size={24} color={styles.toggleIcon.color} />
              }
            </TouchableOpacity>
          )}
        </View>

        {/* User Info */}
        {!isCollapsed && (
          <View style={styles.userInfo}>
            <Text style={styles.userRoleText}>{getRoleDisplayName(userRole)}</Text>
            <Text style={styles.userStatusText}>Active Session</Text>
          </View>
        )}
      </View>

      {/* Navigation */}
      <ScrollView style={styles.navigationContainer} contentContainerStyle={styles.navigationContent}>
        {isCollapsed ? (
          /* Collapsed View - Icons Only */
          <View style={styles.collapsedModules}>
            {MODULES.map((module) => (
              <TouchableOpacity
                key={module.id}
                onPress={() => onModuleSelect(module.id)}
                style={[
                  styles.collapsedModuleButton,
                  currentModule === module.id
                    ? styles.collapsedModuleButtonActive
                    : styles.collapsedModuleButtonInactive
                ]}
                accessibilityLabel={module.title}
              >
                <Icon name={module.icon} size={24} color={
                  currentModule === module.id
                    ? styles.collapsedModuleIconActive.color
                    : styles.collapsedModuleIconInactive.color
                } style={styles.collapsedModuleIcon} />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          /* Expanded View - Full Cards */
          <View style={styles.expandedModules}>
            {MODULES.map((module) => (
              <TouchableOpacity
                key={module.id}
                onPress={() => onModuleSelect(module.id)}
                style={[
                  styles.expandedModuleButton,
                  currentModule === module.id
                    ? styles.expandedModuleButtonActive
                    : styles.expandedModuleButtonInactive
                ]}
              >
                <View style={styles.expandedModuleInner}>
                  <View style={[
                    styles.expandedModuleIconWrapper,
                    currentModule === module.id
                      ? styles.expandedModuleIconWrapperActive
                      : styles.expandedModuleIconWrapperInactive
                  ]}>
                    <Icon
                      name={module.icon}
                      size={20}
                      color={
                        currentModule === module.id
                          ? styles.expandedModuleIconActive.color
                          : module.color.color // Access the color property
                      }
                    />
                  </View>
                  <View style={styles.expandedModuleTextContent}>
                    <Text style={[
                      styles.expandedModuleTitle,
                      currentModule === module.id
                        ? styles.expandedModuleTitleActive
                        : styles.expandedModuleTitleInactive
                    ]}>
                      {module.title}
                    </Text>
                    <Text style={[
                      styles.expandedModuleDescription,
                      currentModule === module.id
                        ? styles.expandedModuleDescriptionActive
                        : styles.expandedModuleDescriptionInactive
                    ]}>
                      {module.description}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <RNButton onPress={onLogout} style={[styles.logoutButton, isCollapsed && styles.logoutButtonCollapsed]} textStyle={styles.logoutButtonText} >
          <Icon name="logout" size={20} color={styles.logoutIcon.color} />
          {!isCollapsed && <Text style={styles.logoutButtonText}>Sign Out</Text>}
        </RNButton>
      </View>
    </View>
  );
};

export default AppSidebar;