// // DashboardOverview.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   Dimensions,
//   SafeAreaView,
//   TouchableOpacity,
//   Platform, // For platform-specific adjustments
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { AppSidebar } from '../layout/AppSidebar';
// import { DashboardHeader } from './DashboardHeader'; // Assuming this is the header component

// // Get device width for responsiveness
// const { width } = Dimensions.get('window');
// const IS_MOBILE = width < 768; // Define a breakpoint for mobile devices

// // --- Reusable UI Components (Defined locally for self-containation in this file) ---
// // These are duplicated in DashboardHeader.jsx; in a real app, they'd be in a shared components folder.
// const Card = ({ children, style }) => (
//   <View style={[styles.card, style]}>
//     {children}
//   </View>
// );

// const CardHeader = ({ children, style }) => (
//   <View style={[styles.cardHeader, style]}>
//     {children}
//   </View>
// );

// const CardTitle = ({ children, style }) => (
//   <Text style={[styles.cardTitle, style]}>
//     {children}
//   </Text>
// );

// const CardDescription = ({ children, style }) => (
//   <Text style={[styles.cardDescription, style]}>
//     {children}
//   </Text>
// );

// const CardContent = ({ children, style }) => (
//   <View style={[styles.cardContent, style]}>
//     {children}
//   </View>
// );

// const Badge = ({ children, variant, style }) => {
//   const badgeStyle = [styles.badge, style];
//   const badgeTextStyle = [styles.badgeText];

//   switch (variant) {
//     case 'destructive':
//       badgeStyle.push(styles.badgeDestructive);
//       badgeTextStyle.push(styles.badgeTextDestructive);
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
//     case 'info': // Added info badge variant
//       badgeStyle.push(styles.badgeInfo);
//       badgeTextStyle.push(styles.badgeTextInfo);
//       break;
//     case 'warning': // Added warning badge variant
//       badgeStyle.push(styles.badgeWarning);
//       badgeTextStyle.push(styles.badgeTextWarning);
//       break;
//     case 'construction': // From ConstructionApp
//       badgeStyle.push(styles.badgeConstruction);
//       badgeTextStyle.push(styles.badgeTextConstruction);
//       break;
//   }

//   return (
//     <View style={badgeStyle}>
//       <Text style={badgeTextStyle}>{children}</Text>
//     </View>
//   );
// };

// // --- Dummy Data ---
// // In a real application, this data would come from an API or a global state manager.
// const dummyData = {
//   projects: [
//     { id: '1', name: 'Tower A Construction', progress: 75, status: 'On Track' },
//     { id: '2', name: 'Basement Excavation', progress: 90, status: 'Completed' },
//     { id: '3', name: 'Interior Finishing', progress: 40, status: 'Delayed' },
//   ],
//   upcomingTasks: [
//     {
//       id: 't1',
//       title: 'Structural Inspection - Tower A L3',
//       time: 'Today, 2:00 PM',
//       priority: 'High',
//       assignee: 'John Doe',
//     },
//     {
//       id: 't2',
//       title: 'Material Delivery - Cement',
//       time: 'Tomorrow, 10:00 AM',
//       priority: 'Medium',
//       assignee: 'Site Logistics',
//     },
//     {
//       id: 't3',
//       title: 'Safety Audit - Site Perimeter',
//       time: 'Fri, July 26, 9:00 AM',
//       priority: 'High',
//       assignee: 'Safety Officer',
//     },
//     {
//       id: 't4',
//       title: 'Weekly Progress Meeting',
//       time: 'Mon, July 29, 11:00 AM',
//       priority: 'Low',
//       assignee: 'Project Manager',
//     },
//   ],
//   recentActivities: [
//     {
//       id: 'a1',
//       type: 'material',
//       description: 'Cement order #C123 received.',
//       time: '2 hours ago',
//       status: 'success',
//     },
//     {
//       id: 'a2',
//       type: 'task',
//       description: 'Task "Install electrical wiring" completed.',
//       time: 'Yesterday',
//       status: 'default',
//     },
//     {
//       id: 'a3',
//       type: 'report',
//       description: 'DPR submitted for Tower B.',
//       time: 'Yesterday',
//       status: 'info',
//     },
//     {
//       id: 'a4',
//       type: 'safety',
//       description: 'Minor incident reported near gate 2.',
//       time: '2 days ago',
//       status: 'destructive',
//     },
//   ],
// };


// // Main DashboardOverview Component Definition - ONLY ONE OF THESE SHOULD EXIST
// const DashboardOverview = () => {
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(IS_MOBILE);
//   const [currentModule, setCurrentModule] = useState('dashboard'); // Default active module

//   const handleToggleSidebar = () => {
//     setIsSidebarCollapsed(!isSidebarCollapsed);
//   };

//   const handleModuleSelect = (moduleId) => {
//     setCurrentModule(moduleId);
//     if (IS_MOBILE) {
//       setIsSidebarCollapsed(true); // Collapse sidebar on module selection for mobile
//     }
//     // In a real app, you'd likely navigate to a new screen or load different content here
//   };

//   // Dummy logout function
//   const handleLogout = () => {
//     console.log('Logging out...');
//     // Implement actual logout logic (e.g., clear tokens, navigate to login)
//   };

//   // Example user role for sidebar display
//   const userRole = 'project-manager'; // This would come from authentication context

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         {/* Sidebar */}
//         {(IS_MOBILE && !isSidebarCollapsed) || !IS_MOBILE ? (
//           <AppSidebar
//             isCollapsed={isSidebarCollapsed}
//             onToggle={handleToggleSidebar}
//             currentModule={currentModule}
//             onModuleSelect={handleModuleSelect}
//             userRole={userRole}
//             onLogout={handleLogout}
//           />
//         ) : null}

//         <View style={[styles.mainContent, IS_MOBILE && !isSidebarCollapsed && styles.mainContentOverlay]}>
//           {/* Header */}
//           <DashboardHeader
//             onMenuPress={handleToggleSidebar}
//             isSidebarCollapsed={isSidebarCollapsed}
//             showMenuButton={IS_MOBILE} // Show menu button only on mobile
//           />

//           {/* Main Dashboard Content */}
//           <ScrollView contentContainerStyle={styles.scrollViewContent}>
//             {/* Project Overview */}
//             <Card style={styles.projectOverviewCard}>
//               <CardHeader>
//                 <CardTitle>Project Overview</CardTitle>
//                 <CardDescription>Current status of ongoing projects.</CardDescription>
//               </CardHeader>
//               <CardContent style={styles.projectOverviewContent}>
//                 {dummyData.projects.map((project) => (
//                   <View key={project.id} style={styles.projectItem}>
//                     <View style={styles.projectHeader}>
//                       <Text style={styles.projectTitle}>{project.name}</Text>
//                       <Badge variant={
//                         project.status === 'On Track' ? 'success' :
//                         project.status === 'Completed' ? 'default' :
//                         'destructive' // 'Delayed'
//                       }>
//                         {project.status}
//                       </Badge>
//                     </View>
//                     <View style={styles.projectProgressContainer}>
//                       <View
//                         style={[
//                           styles.projectProgressLine,
//                           { width: `${project.progress}%` },
//                           project.status === 'On Track' && { backgroundColor: styles.badgeSuccess.backgroundColor },
//                           project.status === 'Completed' && { backgroundColor: styles.badgeDefault.backgroundColor },
//                           project.status === 'Delayed' && { backgroundColor: styles.badgeDestructive.backgroundColor },
//                         ]}
//                       />
//                       <Text style={styles.projectProgressText}>{project.progress}%</Text>
//                     </View>
//                   </View>
//                 ))}
//               </CardContent>
//             </Card>

//             {/* Upcoming Tasks */}
//             <Card style={styles.upcomingTasksCard}>
//               <CardHeader>
//                 <CardTitle>Upcoming Tasks</CardTitle>
//                 <CardDescription>Tasks due in the coming days.</CardDescription>
//               </CardHeader>
//               <CardContent style={styles.upcomingTasksContent}>
//                 {dummyData.upcomingTasks.map((task) => (
//                   <View key={task.id} style={styles.upcomingTaskItem}>
//                     <View style={styles.upcomingTaskHeader}>
//                       <Text style={styles.upcomingTaskTitle}>{task.title}</Text>
//                       <Badge variant={
//                         task.priority === 'High' ? 'destructive' :
//                         task.priority === 'Medium' ? 'warning' :
//                         'default'
//                       } style={styles.upcomingTaskPriorityBadge}>
//                         {task.priority}
//                       </Badge>
//                     </View>
//                     <View style={styles.upcomingTaskDetails}>
//                       <Text style={styles.upcomingTaskTime}>
//                         <Icon name="clock-outline" size={12} color={styles.upcomingTaskTimeIcon.color} style={styles.upcomingTaskTimeIcon} />
//                         {task.time}
//                       </Text>
//                       <Text style={styles.upcomingTaskAssignee}>Assigned to: {task.assignee}</Text>
//                     </View>
//                   </View>
//                 ))}
//               </CardContent>
//             </Card>

//             {/* Recent Activities */}
//             <Card style={styles.recentActivitiesCard}>
//               <CardHeader>
//                 <CardTitle>Recent Activities</CardTitle>
//                 <CardDescription>Latest updates on site activities.</CardDescription>
//               </CardHeader>
//               <CardContent style={styles.recentActivitiesContent}>
//                 {dummyData.recentActivities.map((activity) => (
//                   <View key={activity.id} style={styles.recentActivityItem}>
//                     <Icon
//                       name={
//                         activity.type === 'material' ? 'package-variant' :
//                         activity.type === 'task' ? 'clipboard-check-outline' :
//                         activity.type === 'report' ? 'file-document-outline' :
//                         activity.type === 'safety' ? 'alert-outline' :
//                         'information-outline'
//                       }
//                       size={20}
//                       color={
//                         activity.status === 'success' ? styles.badgeSuccess.backgroundColor :
//                         activity.status === 'destructive' ? styles.badgeDestructive.backgroundColor :
//                         styles.badgeDefault.backgroundColor // Fallback color
//                       }
//                       style={styles.activityIcon}
//                     />
//                     <View style={styles.activityTextContent}>
//                       <Text style={styles.activityDescription}>{activity.description}</Text>
//                       <Text style={styles.activityTime}>{activity.time}</Text>
//                     </View>
//                     <Badge variant={activity.status} style={styles.activityStatusBadge}>
//                       {activity.status}
//                     </Badge>
//                   </View>
//                 ))}
//               </CardContent>
//             </Card>
//           </ScrollView>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#f8fafc', // bg-background
//   },
//   container: {
//     flex: 1,
//     flexDirection: 'row', // For sidebar and main content layout
//   },
//   mainContent: {
//     flex: 1,
//     backgroundColor: '#f8fafc', // bg-background
//     position: 'relative', // For overlay
//   },
//   mainContentOverlay: {
//     // When sidebar is open on mobile, add an overlay effect
//     opacity: Platform.OS === 'web' ? 0.7 : 0.5, // Darken content
//   },
//   scrollViewContent: {
//     padding: 24, // p-6
//     paddingTop: Platform.OS === 'ios' ? 0 : 24, // Adjust for iOS SafeAreaView
//   },

//   // --- Card Styles ---
//   card: {
//     backgroundColor: '#ffffff', // bg-card
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#e2e8f0', // border-border
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 2, // Android shadow
//     marginBottom: 24, // mb-6
//   },
//   cardHeader: {
//     padding: 16, // p-4
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0', // border-border
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#0f172a', // text-foreground
//   },
//   cardDescription: {
//     fontSize: 14,
//     color: '#64748b', // text-muted-foreground
//     marginTop: 4,
//   },
//   cardContent: {
//     padding: 16, // p-4
//   },

//   // --- Project Overview Specific Styles ---
//   projectOverviewCard: {
//     // Specific styles for project overview card if needed
//   },
//   projectOverviewContent: {
//     // Specific padding/margin for content within this card
//   },
//   projectItem: {
//     marginBottom: 16,
//     paddingBottom: 16,
//     borderBottomWidth: 1,
//     borderColor: '#f1f5f9', // border-secondary
//   },
//   projectItemLast: {
//     marginBottom: 0,
//     paddingBottom: 0,
//     borderBottomWidth: 0,
//   },
//   projectHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   projectTitle: {
//     fontSize: 16,
//     fontWeight: '500',
//     color: '#0f172a', // text-foreground
//   },
//   projectProgressContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 8,
//   },
//   projectProgressText: {
//     fontSize: 12,
//     marginLeft: 8,
//     color: '#64748b', // text-muted-foreground
//   },
//   projectProgressLine: {
//     height: 8,
//     borderRadius: 9999,
//   },

//   // --- Upcoming Tasks Specific Styles ---
//   upcomingTasksContent: {
//     // Specific padding/margin for content within this card
//   },
//   upcomingTaskItem: {
//     padding: 12, // p-3
//     backgroundColor: 'rgba(241, 245, 249, 0.5)', // bg-secondary with opacity
//     borderRadius: 8,
//     marginBottom: 16, // mb-4
//   },
//   upcomingTaskHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start', // Align title and badge at start
//   },
//   upcomingTaskTitle: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#0f172a', // text-foreground
//     flexShrink: 1, // Allow text to shrink if badge is long
//     marginRight: 10, // Space between title and badge
//   },
//   upcomingTaskPriorityBadge: {
//     // Specific styles for the priority badge, if any
//   },
//   upcomingTaskDetails: {
//     marginTop: 8, // mt-2
//   },
//   upcomingTaskTime: {
//     fontSize: 12,
//     color: '#64748b', // text-muted-foreground
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   upcomingTaskTimeIcon: {
//     color: '#64748b', // Ensure a color is defined for this icon
//     marginRight: 4, // mr-1
//   },
//   upcomingTaskAssignee: {
//     fontSize: 12,
//     color: '#64748b', // text-muted-foreground
//     marginTop: 4, // mt-1
//   },

//   // --- Recent Activities Specific Styles ---
//   recentActivitiesCard: {
//     marginBottom: 24, // mb-6
//   },
//   recentActivitiesContent: {
//     // Specific padding/margin for content within this card
//   },
//   recentActivityItem: {
//     flexDirection: 'row',
//     alignItems: 'flex-start', // Align items at the top
//     paddingVertical: 8,
//     borderBottomWidth: 1,
//     borderColor: '#f1f5f9', // border-secondary
//   },
//   recentActivityItemLast: {
//     borderBottomWidth: 0, // No border for the last item
//   },
//   activityIcon: {
//     color: '#0f172a', // Default color for activity icons, adjust as needed
//     marginRight: 12, // mr-3
//     marginTop: 2, // Slightly offset to align with text
//   },
//   activityTextContent: {
//     flex: 1, // Take remaining space
//     marginRight: 12, // Space before badge
//   },
//   activityDescription: {
//     fontSize: 14,
//     color: '#0f172a', // text-foreground
//   },
//   activityTime: {
//     fontSize: 12,
//     color: '#64748b', // text-muted-foreground
//     marginTop: 2,
//   },
//   activityStatusBadge: {
//     marginLeft: 12, // ml-3
//     // Inherits styles from Badge
//   },

//   // --- Badge Styles (from DashboardHeader, duplicated for consistency) ---
//   badge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 9999, // full rounded
//     minWidth: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   badgeText: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   badgeConstruction: {
//     backgroundColor: '#0b2247', // bg-primary
//   },
//   badgeTextConstruction: {
//     color: '#ffffff', // text-primary-foreground
//   },
//   badgeDestructive: {
//     backgroundColor: '#ef4444', // bg-destructive
//   },
//   badgeTextDestructive: {
//     color: '#ffffff', // text-destructive-foreground
//   },
//   badgeDefault: {
//     backgroundColor: '#e2e8f0', // bg-muted
//   },
//   badgeTextDefault: {
//     color: '#0f172a', // text-foreground
//   },
//   badgeSecondary: {
//     backgroundColor: '#e2e8f0', // bg-secondary (often same as muted)
//   },
//   badgeTextSecondary: {
//     color: '#0f172a', // text-secondary-foreground (often same as foreground)
//   },
//   badgeOutline: {
//     backgroundColor: 'transparent',
//     borderColor: '#e2e8f0', // border-input
//     borderWidth: 1,
//   },
//   badgeTextOutline: {
//     color: '#0f172a', // text-foreground
//   },
//   badgeSuccess: {
//     backgroundColor: '#22c55e', // bg-success
//   },
//   badgeTextSuccess: {
//     color: '#ffffff', // text-success-foreground
//   },
//   badgeInfo: {
//     backgroundColor: '#3b82f6', // bg-info
//   },
//   badgeTextInfo: {
//     color: '#ffffff', // text-info-foreground
//   },
//   badgeWarning: {
//     backgroundColor: '#f59e0b', // bg-warning
//   },
//   badgeTextWarning: {
//     color: '#ffffff', // text-warning-foreground
//   },

//   // --- Reusable Button Styles (from LoginPage, duplicated for consistency) ---
//   rnButton: {
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row', // For icon and text
//   },
//   rnButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   rnButtonDisabled: {
//     opacity: 0.6,
//   },
// });

// export default DashboardOverview;