import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView, // Good practice for overall screen layout
  TouchableOpacity, // Used for the "Coming Soon" Card in place of <div>
} from 'react-native';

// Assuming these are now React Native components
import LoginPage from './src/component/auth/LoginPage';


import TaskManagement from '../components/modules/TaskManagement';
import DprWprReporting from '../components/modules/DprWprReporting';
import LabourAttendance from '../components/modules/LabourAttendance';
import MaterialManagement from '../components/modules/MaterialManagement';

// --- Minimal React Native UI Component Replacements ---
// You would replace these with a proper RN UI library or more robust custom components.

// Basic Card Component for React Native
const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>
    {children}
  </View>
);

const CardHeader = ({ children, style }) => (
  <View style={[styles.cardHeader, style]}>
    {children}
  </View>
);

const CardTitle = ({ children, style }) => (
  <Text style={[styles.cardTitle, style]}>
    {children}
  </Text>
);

const CardDescription = ({ children, style }) => (
  <Text style={[styles.cardDescription, style]}>
    {children}
  </Text>
);

const CardContent = ({ children, style }) => (
  <View style={[styles.cardContent, style]}>
    {children}
  </View>
);

// Basic Badge Component for React Native
const Badge = ({ children, variant, style }) => {
  const badgeStyle = [styles.badge, style];
  if (variant === 'construction') {
    badgeStyle.push(styles.badgeConstruction);
  }
  return (
    <View style={badgeStyle}>
      <Text style={styles.badgeText}>{children}</Text>
    </View>
  );
};

// --- Main ConstructionApp Component ---
export const ConstructionApp = () => {
  const [user, setUser] = useState({
    email: '',
    role: '',
    isAuthenticated: false
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentModule, setCurrentModule] = useState('dashboard');

  const handleLogin = (role, email) => {
    setUser({
      email,
      role,
      isAuthenticated: true
    });
  };

  const handleLogout = () => {
    setUser({
      email: '',
      role: '',
      isAuthenticated: false
    });
    setCurrentModule('dashboard');
  };

  const renderModuleContent = () => {
    switch (currentModule) {
      case 'dashboard':
        // Ensure DashboardOverview is a React Native component
        return <DashboardOverview userRole={user.role} />;

      case 'task-management':
        // Ensure TaskManagement is a React Native component
        return <TaskManagement />;

      case 'dpr-wpr':
        // Ensure DprWprReporting is a React Native component
        return <DprWprReporting />;

      case 'labour-attendance':
        // Ensure LabourAttendance is a React Native component
        return <LabourAttendance />;

      case 'material-management':
        // Ensure MaterialManagement is a React Native component
        return <MaterialManagement />;

      case 'qa-qc':
        return (
          <View style={styles.modulePadding}>
            <Card>
              <CardHeader style={styles.cardHeaderFlex}>
                <CardTitle style={styles.cardTitleFlex}>
                  QA/QC Features
                  <Badge variant="construction">Coming Soon</Badge>
                </CardTitle>
                <CardDescription>
                  Standard checklists, snag list tracking, and non-conformance reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Text style={styles.textMutedForeground}>
                  Quality assurance and control system with standardized checklists,
                  defect tracking, and comprehensive non-conformance reporting.
                </Text>
              </CardContent>
            </Card>
          </View>
        );

      case 'safety-management':
        return (
          <View style={styles.modulePadding}>
            <Card>
              <CardHeader style={styles.cardHeaderFlex}>
                <CardTitle style={styles.cardTitleFlex}>
                  Safety Management
                  <Badge variant="construction">Coming Soon</Badge>
                </CardTitle>
                <CardDescription>
                  Incident/Near Miss logging, safety audit checklists, PTW workflows, and toolbox talk history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Text style={styles.textMutedForeground}>
                  Comprehensive safety management system for incident reporting, safety audits,
                  permit-to-work processes, and toolbox talk documentation.
                </Text>
              </CardContent>
            </Card>
          </View>
        );

      case 'progress-monitoring':
        return (
          <View style={styles.modulePadding}>
            <Card>
              <CardHeader style={styles.cardHeaderFlex}>
                <CardTitle style={styles.cardTitleFlex}>
                  Progress Monitoring
                  <Badge variant="construction">Coming Soon</Badge>
                </CardTitle>
                <CardDescription>
                  Plan vs Actual tracking with AI image detection and unit-wise progress dashboards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Text style={styles.textMutedForeground}>
                  Advanced progress monitoring with AI-powered image analysis,
                  plan vs actual comparisons, and detailed unit-wise progress tracking.
                </Text>
              </CardContent>
            </Card>
          </View>
        );

      case 'billing':
        return (
          <View style={styles.modulePadding}>
            <Card>
              <CardHeader style={styles.cardHeaderFlex}>
                <CardTitle style={styles.cardTitleFlex}>
                  Billing
                  <Badge variant="construction">Coming Soon</Badge>
                </CardTitle>
                <CardDescription>
                  BOQ % tracking, joint measurement, and subcontractor invoicing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Text style={styles.textMutedForeground}>
                  Complete billing solution with BOQ percentage tracking,
                  joint measurement processes, and automated subcontractor invoicing.
                </Text>
              </CardContent>
            </Card>
          </View>
        );

      default:
        return <DashboardOverview userRole={user.role} />;
    }
  };

  if (!user.isAuthenticated) {
    // LoginPage must be a React Native component
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Sidebar */}
        <AppSidebar
          isCollapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          currentModule={currentModule}
          onModuleSelect={setCurrentModule}
          userRole={user.role}
          onLogout={handleLogout}
        />

        {/* Main Content */}
        <View style={styles.mainContent}>
          <DashboardHeader
            currentModule={currentModule}
            userRole={user.role}
            userName={user.email.split('@')[0]}
          />

          {/* Content Area */}
          <ScrollView style={styles.contentArea}>
            {renderModuleContent()}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc', // Corresponds to `bg-background` or a light background
  },
  container: {
    flex: 1,
    flexDirection: 'row', // For sidebar and main content layout
  },
  mainContent: {
    flex: 1,
    flexDirection: 'column',
    overflow: 'hidden', // Ensures content doesn't spill out
  },
  contentArea: {
    flex: 1,
    backgroundColor: '#f8fafc', // Corresponds to `bg-background`
  },
  modulePadding: {
    padding: 24, // Equivalent to p-6 (6 * 4 = 24)
  },
  // --- Card Styles ---
  card: {
    backgroundColor: '#ffffff', // Card background
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0', // From border-gray-200 or similar
    shadowColor: '#000', // Basic shadow for elevation
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2, // Android elevation
  },
  cardHeader: {
    padding: 16, // p-4
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  cardHeaderFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600', // Semi-bold
    color: '#0f172a', // text-gray-900 or similar
  },
  cardTitleFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1, // Allow title and badge to space out
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b', // text-gray-500 or text-muted-foreground
    marginTop: 4,
  },
  cardContent: {
    padding: 16, // p-4
  },
  textMutedForeground: {
    color: '#64748b', // text-muted-foreground
    fontSize: 14,
    lineHeight: 20,
  },
  // --- Badge Styles ---
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999, // fully rounded
    minWidth: 60, // Ensure badge has some width
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10, // Space from title
  },
  badgeConstruction: {
    backgroundColor: '#0b2247ff', // Your construction specific color
  },
  badgeText: {
    color: '#ffffff', // White text
    fontSize: 12,
    fontWeight: '500', // Medium font weight
  },
});

export default ConstructionApp;