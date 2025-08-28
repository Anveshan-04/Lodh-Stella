
// // DashboardScreen.jsx
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   Dimensions,
//   SafeAreaView,
//   TouchableOpacity,
//   TextInput,
//   Modal,
//   Platform,
//   StatusBar,
//   Image, // Import Image component
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { LabourAttendance } from '../modules/LabourAttendance';
// import ProfileScreen from './ProfileScreen'; // Import the new ProfileScreen component
// import { BossDashboard } from '../dashboard/BossDashboard'; // Import BossDashboard componen
// import  Report  from '../Report/report';

// // Import the logo image
// import Logo from '../../assets/logo-dark.png'; // Update the path to your logo file

// // Placeholder components for other modules (as they were not provided)
// // In a real application, you would import these from their respective files.
// const TaskManagement = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>Task Management Module</Text>
//     <Text style={styles.moduleDescription}>This is where you can manage tasks.</Text>
//   </View>
// );

// const DprWprReporting = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>DPR/WPR Reporting Module</Text>
//     <Text style={styles.moduleDescription}>Daily and Weekly Progress Reports go here.</Text>
//   </View>
// );

// const MaterialManagement = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>Material Management Module</Text>
//     <Text style={styles.moduleDescription}>Manage construction materials.</Text>
//   </View>
// );

// const QaQcFeatures = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>QA/QC Features Module</Text>
//     <Text style={styles.moduleDescription}>Quality checklists and tracking.</Text>
//   </View>
// );

// const SafetyManagement = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>Safety Management Module</Text>
//     <Text style={styles.moduleDescription}>Incident logging and audits.</Text>
//   </View>
// );

// const ProgressMonitoring = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>Progress Monitoring Module</Text>
//     <Text style={styles.moduleDescription}>Plan vs Actual tracking.</Text>
//   </View>
// );

// const Billing = () => (
//   <View style={styles.moduleContent}>
//     <Text style={styles.moduleTitle}>Billing Module</Text>
//     <Text style={styles.moduleDescription}>BOQ tracking and invoicing.</Text>
//   </View>
// );

// // Get device width for responsiveness
// const { width } = Dimensions.get('window');
// const IS_MOBILE = width < 768;

// // --- Reusable UI Components (Defined locally for self-containment) ---
// const RNButton = ({ children, onPress, disabled, style, textStyle, icon, iconSize = 20, iconColor = '#ffffff' }) => (
//   <TouchableOpacity
//     onPress={onPress}
//     style={[styles.rnButton, disabled && styles.rnButtonDisabled, style]}
//     disabled={disabled}
//   >
//     {icon && <Icon name={icon} size={iconSize} color={iconColor} style={styles.rnButtonIcon} />}
//     <Text style={[styles.rnButtonText, textStyle]}>{children}</Text>
//   </TouchableOpacity>
// );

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
//     case 'info':
//       badgeStyle.push(styles.badgeInfo);
//       badgeTextStyle.push(styles.badgeTextInfo);
//       break;
//     case 'warning':
//       badgeStyle.push(styles.badgeWarning);
//       badgeTextStyle.push(styles.badgeTextWarning);
//       break;
//     case 'construction':
//       badgeStyle.push(styles.badgeConstruction);
//       badgeTextStyle.push(styles.badgeTextConstruction);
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

// // Dummy Data for demonstration of workers and attendance records
// // In a real application, these would come from an API or global state
// const dummyWorkers = [
//   { id: 'W1', name: 'Worker A', contractorId: '1', supervisorId: '3', room: 'Room 101' },
//   { id: 'W2', name: 'Worker B', contractorId: '1', supervisorId: '3', room: 'Room 102' },
//   { id: 'W3', name: 'Worker C', contractorId: '2', supervisorId: '4', room: 'Room 101' },
//   { id: 'W4', name: 'Worker D', contractorId: '2', supervisorId: '4', room: 'Room 103' },
//   { id: 'W5', name: 'Worker E', contractorId: '1', supervisorId: '3', room: 'Room 102' },
// ];

// const dummyAttendanceRecords = [
//   { workerId: 'W1', date: '2025-08-04', status: 'present', checkIn: '08:00', checkOut: '17:00' },
//   { workerId: 'W2', date: '2025-08-04', status: 'late', checkIn: '08:30', checkOut: '17:00' },
//   { workerId: 'W3', date: '2025-08-04', status: 'absent', checkIn: null, checkOut: null },
//   { workerId: 'W4', date: '2025-08-04', status: 'present', checkIn: '08:15', checkOut: '17:15' },
//   { workerId: 'W5', date: '2025-08-03', status: 'present', checkIn: '08:00', checkOut: '17:00' },
// ];


// // --- Dummy Data ---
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

// // --- Bottom Navigation Bar Component ---
// const BottomNavigationBar = ({ currentModule, onModuleSelect, userRole }) => {
//   const getAccessibleModules = (role) => {
//     // All modules with their roles
//     const allModules = [
//       { id: 'dashboard', title: 'Dashboard', icon: 'view-dashboard', roles: ['project-manager', 'site-manager', 'contractor'] },
//       { id: 'task-management', title: 'Tasks', icon: 'clipboard-list-outline', roles: ['project-manager', 'site-manager', 'contractor', 'labour'] },
//       { id: 'dpr-wpr', title: 'Reports', icon: 'file-document-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
//       { id: 'labour-attendance', title: 'Attendance', icon: 'account-group-outline', roles: ['project-manager', 'site-manager', 'camp-boss'] },
//       { id: 'material-management', title: 'Materials', icon: 'package-variant-closed', roles: ['project-manager', 'site-manager', 'contractor'] },
//       { id: 'qa-qc', title: 'QA/QC', icon: 'shield-check-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
//       { id: 'safety-management', title: 'Safety', icon: 'alert-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
//       { id: 'progress-monitoring', title: 'Progress', icon: 'chart-bar', roles: ['project-manager'] },
//       { id: 'billing', title: 'Billing', icon: 'calculator', roles: ['project-manager', 'contractor'] },
//       { id: 'Report', title: 'Report', icon: 'file-document-outline', roles: ['camp-boss'] },
//       { id: 'camp-boss-dashboard', title: 'Home', icon: 'view-dashboard', roles: ['camp-boss'] },
//     ];

//     const filteredModules = allModules.filter(module => module.roles.includes(role));
    
//     const profileModule = { id: 'profile', title: 'Profile', icon: 'account-circle-outline', roles: ['project-manager', 'site-manager', 'camp-boss', 'contractor', 'labour'] };
//     if (profileModule.roles.includes(role)) {
//         filteredModules.push(profileModule);
//     }

//     if (role === 'camp-boss') {
//       // Find the modules
//       const campBossDashboardModule = filteredModules.find(m => m.id === 'camp-boss-dashboard');
//       const labourAttendanceModule = filteredModules.find(m => m.id === 'labour-attendance');
//       const ReportModule = filteredModules.find(m => m.id === 'Report');
     
//       // Create a new, ordered array
//       const orderedModules = [];
//       if (campBossDashboardModule) orderedModules.push(campBossDashboardModule);
//       if (labourAttendanceModule) orderedModules.push(labourAttendanceModule);
     
//       if (ReportModule) orderedModules.push(ReportModule);

//       return orderedModules;
//     }

//     return filteredModules;
//   };
  
//   const accessibleModules = getAccessibleModules(userRole);

//   return (
//     <View style={styles.bottomNavigationBar}>
//       {accessibleModules.map((module) => (
//         <TouchableOpacity
//           key={module.id}
//           style={styles.bottomNavItem}
//           onPress={() => onModuleSelect(module.id)}
//         >
//           <Icon
//             name={module.icon}
//             size={24}
//             color={currentModule === module.id ? '#0b2247' : '#64748b'} // Active vs Inactive color
//           />
//           <Text
//             style={[
//               styles.bottomNavItemText,
//               currentModule === module.id ? styles.bottomNavItemTextActive : styles.bottomNavItemTextInactive,
//             ]}
//           >
//             {module.title}
//           </Text>
//         </TouchableOpacity>
//       ))}
//     </View>
//   );
// };


// // Main Combined Dashboard Component
// const DashboardScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute(); // Use useRoute to access route.params

//   // Get user object from route params, or default to a guest user
//   const { user } = route.params || { user: { id: 'UID-000', name: 'Guest User', role: 'guest', email: 'guest@example.com', department: 'N/A', permissions: 'Limited' } }; // Added more user properties

//   // --- State Declarations (moved to top of component) ---
//   const [currentModule, setCurrentModule] = useState('dashboard'); // Default active module
//   const [isSearchActive, setIsSearchActive] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const [isNotificationsModalVisible, setIsNotificationsModalVisible] = useState(false);

//   // States for workers and attendance records
//   const [workers, setWorkers] = useState(dummyWorkers);
//   const [attendanceRecords, setAttendanceRecords] = useState(dummyAttendanceRecords);


//   useEffect(() => {
//     if (user.role === 'camp-boss') {
//       setCurrentModule('camp-boss-dashboard'); // Default to the new Camp Boss Dashboard
//     } else {
//       setCurrentModule('dashboard');
//     }
//   }, [user.role]);

//   const handleModuleSelect = (moduleId) => {
//       setCurrentModule(moduleId);
//   };

//   const handleSearch = () => {
//     console.log('Searching for:', searchText);
//   };

//   const handleNotificationPress = (notificationId) => {
//     console.log('Notification pressed:', notificationId);
//   };

//   const handleAddWorker = (newWorkerData) => {
//     const newId = `W${workers.length + 1}`; // Simple ID generation
//     setWorkers([...workers, { id: newId, ...newWorkerData }]);
//     console.log('New worker added:', { id: newId, ...newWorkerData });
//   };

//   const handleViewRoomAttendance = () => {
//     console.log("Viewing room attendance...");
//     // You can navigate to a new screen or change module here if a more detailed view is needed
//   };

//   const handleLogout = () => {
//     console.log('Logging out...');
//     // Example: Navigate back to Login or Auth screen
//     navigation.replace('Login'); // Assuming 'Login' is your login screen route name
//   };

//   // --- Function to render module-specific content ---
//   const renderModuleContent = () => {
//     switch (currentModule) {
//       case 'dashboard':
//         if (user.role === 'project-manager' || user.role === 'site-manager' || user.role === 'contractor') {
//             return (
//               <ScrollView contentContainerStyle={styles.scrollViewContent}>
//                 {/* Project Overview */}
//                 <Card style={styles.projectOverviewCard}>
//                   <CardHeader>
//                     <CardTitle>Project Overview</CardTitle>
//                     <CardDescription>Status of ongoing projects.</CardDescription>
//                   </CardHeader>
//                   <CardContent style={styles.projectOverviewContent}>
//                     {dummyData.projects.map((project, index) => (
//                       <View key={project.id} style={[styles.projectItem, index === dummyData.projects.length - 1 && styles.projectItemLast]}>
//                         <View style={styles.projectHeader}>
//                           <Text style={styles.projectTitle}>{project.name}</Text>
//                           <Badge variant={
//                             project.status === 'On Track' ? 'success' :
//                             project.status === 'Completed' ? 'default' :
//                             'destructive'
//                           }>
//                             {project.status}
//                           </Badge>
//                         </View>
//                         <View style={styles.projectProgressContainer}>
//                           <View
//                             style={[
//                               styles.projectProgressLine,
//                               { width: `${project.progress}%` },
//                               project.status === 'On Track' && { backgroundColor: styles.badgeSuccess.backgroundColor },
//                               project.status === 'Completed' && { backgroundColor: styles.badgeDefault.backgroundColor },
//                               project.status === 'Delayed' && { backgroundColor: styles.badgeDestructive.backgroundColor },
//                             ]}
//                           />
//                           <Text style={styles.projectProgressText}>{project.progress}%</Text>
//                         </View>
//                       </View>
//                     ))}
//                   </CardContent>
//                 </Card>

//                 {/* Upcoming Tasks */}
//                 <Card style={styles.upcomingTasksCard}>
//                   <CardHeader>
//                     <CardTitle>Upcoming Tasks</CardTitle>
//                     <CardDescription>Tasks due in the coming days.</CardDescription>
//                   </CardHeader>
//                   <CardContent style={styles.upcomingTasksContent}>
//                     {dummyData.upcomingTasks.map((task, index) => (
//                       <View key={task.id} style={[styles.upcomingTaskItem, index === dummyData.upcomingTasks.length - 1 && styles.upcomingTaskItemLast]}>
//                         <View style={styles.upcomingTaskHeader}>
//                           <Text style={styles.upcomingTaskTitle}>{task.title}</Text>
//                           <Badge variant={
//                             task.priority === 'High' ? 'destructive' :
//                             task.priority === 'Medium' ? 'warning' :
//                             'default'
//                           } style={styles.upcomingTaskPriorityBadge}>
//                             {task.priority}
//                           </Badge>
//                         </View>
//                         <View style={styles.upcomingTaskDetails}>
//                           <Text style={styles.upcomingTaskTime}>
//                             <Icon name="clock-outline" size={12} color={styles.upcomingTaskTimeIcon.color} style={styles.upcomingTaskTimeIcon} />
//                             {task.time}
//                           </Text>
//                           <Text style={styles.upcomingTaskAssignee}>Assigned to: {task.assignee}</Text>
//                         </View>
//                       </View>
//                     ))}
//                   </CardContent>
//                 </Card>

//                 {/* Recent Activities */}
//                 <Card style={styles.recentActivitiesCard}>
//                   <CardHeader>
//                     <CardTitle>Recent Activities</CardTitle>
//                     <CardDescription>Latest updates on site activities.</CardDescription>
//                   </CardHeader>
//                   <CardContent style={styles.recentActivitiesContent}>
//                     {dummyData.recentActivities.map((activity, index) => (
//                       <View key={activity.id} style={[styles.recentActivityItem, index === dummyData.recentActivities.length - 1 && styles.recentActivityItemLast]}>
//                         <Icon
//                           name={
//                             activity.type === 'material' ? 'package-variant' :
//                             activity.type === 'task' ? 'clipboard-check-outline' :
//                             activity.type === 'report' ? 'file-document-outline' :
//                             activity.type === 'safety' ? 'alert-outline' :
//                             'information-outline'
//                           }
//                           size={20}
//                           color={
//                             activity.status === 'success' ? styles.badgeSuccess.backgroundColor :
//                             activity.status === 'destructive' ? styles.badgeDestructive.backgroundColor :
//                             styles.badgeDefault.backgroundColor
//                           }
//                           style={styles.activityIcon}
//                         />
//                         <View style={styles.activityTextContent}>
//                           <Text style={styles.activityDescription}>{activity.description}</Text>
//                           <Text style={styles.activityTime}>{activity.time}</Text>
//                         </View>
//                         <Badge variant={activity.status} style={styles.activityStatusBadge}>
//                           {activity.status}
//                         </Badge>
//                       </View>
//                     ))}
//                   </CardContent>
//                 </Card>
//               </ScrollView>
//             );
//         } else if (user.role === 'camp-boss' || user.role === 'labour') {
//           return (
//             <View style={styles.moduleContent}>
//               <Text style={styles.moduleTitle}>Welcome, {user.name}!</Text>
//               <Text style={styles.moduleDescription}>
//                 As a {user.role}, your primary focus is on Labour & Attendance.
//                 Please navigate to the "Labour" tab below.
//               </Text>
//               <RNButton
//                 onPress={() => setCurrentModule('labour-attendance')}
//                 style={{ marginTop: 20, backgroundColor: '#0b2247' }}
//                 textStyle={{ color: '#ffffff' }}
//               >
//                 Go to Labour Attendance
//               </RNButton>
//             </View>
//           );
//         }
//         return (
//           <View style={styles.moduleContent}>
//             <Text style={styles.moduleTitle}>Dashboard Access Denied</Text>
//             <Text style={styles.moduleDescription}>
//               You do not have permission to view the main dashboard.
//             </Text>
//           </View>
//         );

//       case 'camp-boss-dashboard': // New case for Camp Boss Dashboard
//         return (
//           <BossDashboard
//             workers={workers}
//             attendanceRecords={attendanceRecords}
//             onBack={() => setCurrentModule('dashboard')} // Example: Go back to general dashboard or a specific landing for camp boss
//             onAddWorker={handleAddWorker}
//             onViewRoomAttendance={handleViewRoomAttendance}
//           />
//         );
//       case 'task-management':
//         return <TaskManagement />;
//       case 'dpr-wpr':
//         return <DprWprReporting />;
//       case 'labour-attendance':
//         return <LabourAttendance />;
//       case 'material-management':
//         return <MaterialManagement />;
//       case 'qa-qc':
//         return <QaQcFeatures />;
//       case 'safety-management':
//         return <SafetyManagement />;
//       case 'progress-monitoring':
//         return <ProgressMonitoring />;
//       case 'billing':
//         return <Billing />;
//       case 'profile':
//         return <ProfileScreen user={user} handleLogout={handleLogout} />;
//       case 'Report':
//         return <Report/>
//       default:
//         return (
//           <View style={styles.moduleContent}>
//             <Text style={styles.moduleTitle}>Select a Module from Bottom Navigation</Text>
//             <Text style={styles.moduleDescription}>Content will appear here.</Text>
//           </View>
//         );
//     }
//   };


//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         <View style={styles.mainContent}>
//           {/* Logo Section */}
//           <View style={styles.logoContainer}>
//             <Image
//               source={Logo}
//               style={styles.logo}
//               resizeMode="contain"
//             />
//           </View>
//           {/* Header Section */}
//           <SafeAreaView style={styles.headerSafeArea}>
//             <View style={styles.header}>
//               <View style={styles.leftSection}>
//                 <View style={[styles.searchContainer, isSearchActive && styles.searchContainerActive]}>
//                   <Icon name="magnify" size={20} color={styles.searchIcon.color} style={styles.searchIcon} />
//                   <TextInput
//                     style={styles.searchInput}
//                     placeholder="Search..."
//                     placeholderTextColor={styles.placeholderText.color}
//                     value={searchText}
//                     onChangeText={setSearchText}
//                     onFocus={() => setIsSearchActive(true)}
//                     onBlur={() => setIsSearchActive(false)}
//                     onSubmitEditing={handleSearch}
//                   />
//                   {isSearchActive && searchText.length > 0 && (
//                     <TouchableOpacity onPress={() => setSearchText('')} style={styles.clearSearchButton}>
//                       <Icon name="close-circle" size={16} color={styles.clearSearchIcon.color} />
//                     </TouchableOpacity>
//                   )}
//                 </View>
//               </View>
//               <View style={styles.rightSection}>
//                 <TouchableOpacity onPress={() => setIsNotificationsModalVisible(true)} style={styles.iconButton}>
//                   <Icon name="bell-outline" size={24} color={styles.iconPrimary.color} />
//                   {dummyData.upcomingTasks.length > 0 && (
//                     <View style={styles.notificationBadge}>
//                       <Text style={styles.notificationBadgeText}>{dummyData.upcomingTasks.length}</Text>
//                     </View>
//                   )}
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </SafeAreaView>

//           {/* Notifications Modal */}
//           <Modal
//             animationType="fade"
//             transparent={true}
//             visible={isNotificationsModalVisible}
//             onRequestClose={() => setIsNotificationsModalVisible(false)}
//           >
//             <TouchableOpacity
//               style={styles.modalOverlay}
//               activeOpacity={1}
//               onPressOut={() => setIsNotificationsModalVisible(false)}
//             >
//               <View style={[styles.notificationsModal, Platform.OS === 'web' && styles.notificationsModalWeb]}>
//                 <Text style={styles.modalTitle}>Notifications</Text>
//                 {dummyData.upcomingTasks.length > 0 ? (
//                   dummyData.upcomingTasks.map((notification) => (
//                     <TouchableOpacity
//                       key={notification.id}
//                       style={styles.notificationItem}
//                       onPress={() => handleNotificationPress(notification.id)}
//                     >
//                       <Text style={styles.notificationMessage}>{notification.title}</Text>
//                       <View style={styles.notificationFooter}>
//                         <Text style={styles.notificationTime}>{notification.time}</Text>
//                         <Badge variant={
//                           notification.priority === 'High' ? 'destructive' :
//                           notification.priority === 'Medium' ? 'warning' :
//                           'default'
//                         }>
//                           {notification.priority}
//                         </Badge>
//                       </View>
//                     </TouchableOpacity>
//                   ))
//                 ) : (
//                   <Text style={styles.noNotificationsText}>No new notifications.</Text>
//                 )}
//                 <RNButton
//                   onPress={() => setIsNotificationsModalVisible(false)}
//                   style={styles.closeModalButton}
//                   textStyle={styles.closeModalButtonText}
//                 >
//                   Close
//                 </RNButton>
//               </View>
//             </TouchableOpacity>
//           </Modal>

//           {/* Dynamic Module Content */}
//           {renderModuleContent()}
//         </View>
//       </View>
//       {/* Bottom Navigation Bar */}
//       <BottomNavigationBar currentModule={currentModule} onModuleSelect={handleModuleSelect} userRole={user.role} />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#f8fafc',
//   },
//   headerSafeArea: {
//     backgroundColor: '#ffffff',
//     paddingTop: StatusBar.currentHeight || 0, // Adjust for status bar height
//     ...Platform.select({
//       web: {
//         paddingTop: 0,
//       },
//     }),
//   },
//   container: {
//     flex: 1,
//     flexDirection: 'column',
//   },
//   mainContent: {
//     flex: 1,
//     backgroundColor: '#f8fafc',
//     position: 'relative',
//     paddingBottom: 70, // Add padding for the bottom navigation bar
//   },
//   scrollViewContent: {
//     padding: 24,
//     paddingTop: Platform.OS === 'ios' ? 0 : 24,
//   },
//   moduleContent: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 24,
//   },
//   moduleTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#0f172a',
//   },
//   moduleDescription: {
//     fontSize: 16,
//     color: '#64748b',
//     textAlign: 'center',
//   },
//   logoContainer: {
//     alignItems: 'center',
//     paddingTop: 7,
//     paddingBottom: 5,
//     backgroundColor: '#ffffff',
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0',
//   },
//   logo: {
//     width: 150, // Adjust the width as needed
//     height: 55, // Adjust the height as needed
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 12,
//     paddingVertical: 10,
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
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f1f5f9',
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     flex: 1,
//     maxWidth: 300,
//     minWidth: 100,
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
//     fontSize: 12,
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
//     position: 'relative',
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

//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#e2e8f0',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 2,
//     marginBottom: 24,
//   },
//   cardHeader: {
//     padding: 16,
//     borderBottomWidth: 1,
//     borderColor: '#e2e8f0',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#0f172a',
//   },
//   cardDescription: {
//     fontSize: 14,
//     color: '#64748b',
//     marginTop: 4,
//   },
//   cardContent: {
//     padding: 16,
//   },

//   projectOverviewCard: {},
//   projectOverviewContent: {},
//   projectItem: {
//     marginBottom: 16,
//     paddingBottom: 16,
//     borderBottomWidth: 1,
//     borderColor: '#f1f5f9',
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
//     color: '#0f172a',
//   },
//   projectProgressContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 8,
//   },
//   projectProgressText: {
//     fontSize: 12,
//     marginLeft: 8,
//     color: '#64748b',
//   },
//   projectProgressLine: {
//     height: 8,
//     borderRadius: 9999,
//   },

//   upcomingTasksContent: {},
//   upcomingTaskItem: {
//     padding: 12,
//     backgroundColor: 'rgba(241, 245, 249, 0.5)',
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   upcomingTaskItemLast: {
//     marginBottom: 0,
//     paddingBottom: 0,
//     borderBottomWidth: 0,
//   },
//   upcomingTaskHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//   },
//   upcomingTaskTitle: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#0f172a',
//     flexShrink: 1,
//     marginRight: 10,
//   },
//   upcomingTaskPriorityBadge: {},
//   upcomingTaskDetails: {
//     marginTop: 8,
//   },
//   upcomingTaskTime: {
//     fontSize: 12,
//     color: '#64748b',
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   upcomingTaskTimeIcon: {
//     color: '#64748b',
//     marginRight: 4,
//   },
//   upcomingTaskAssignee: {
//     fontSize: 12,
//     color: '#64748b',
//     marginTop: 4,
//   },

//   recentActivitiesCard: {
//     marginBottom: 24,
//   },
//   recentActivitiesContent: {},
//   recentActivityItem: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     paddingVertical: 8,
//     borderBottomWidth: 1,
//     borderColor: '#f1f5f9',
//   },
//   recentActivityItemLast: {
//     borderBottomWidth: 0,
//   },
//   activityIcon: {
//     color: '#0f172a',
//     marginRight: 12,
//     marginTop: 2,
//   },
//   activityTextContent: {
//     flex: 1,
//     marginRight: 12,
//   },
//   activityDescription: {
//     fontSize: 14,
//     color: '#0f172a',
//   },
//   activityTime: {
//     fontSize: 12,
//     color: '#64748b',
//     marginTop: 2,
//   },
//   activityStatusBadge: {},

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
//   rnButtonIcon: {
//       marginRight: 8,
//   },

//   // --- Bottom Navigation Bar Styles ---
//   bottomNavigationBar: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     borderTopWidth: 1,
//     borderColor: '#e2e8f0',
//     paddingVertical: 8,
//     paddingBottom: Platform.OS === 'ios' ? 20 : 8, // Adjust for iPhone notch
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 5,
//   },
//   bottomNavItem: {
//     flex: 1,
//     alignItems: 'center',
//     paddingVertical: 4,
//   },
//   bottomNavItemText: {
//     fontSize: 10,
//     marginTop: 4,
//     fontWeight: '500',
//   },
//   bottomNavItemTextActive: {
//     color: '#0b2247',
//   },
//   bottomNavItemTextInactive: {
//     color: '#64748b',
//   },
// });

// export default DashboardScreen;


//******************************************************************************* */

// DashboardScreen.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
  StatusBar,
  Image, // Import Image component
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import  LabourAttendance  from '../modules/LabourAttendance';
import ProfileScreen from './ProfileScreen'; // Import the new ProfileScreen component
import { BossDashboard } from '../dashboard/BossDashboard'; // Import BossDashboard componen
import  Report  from '../Report/report';

// Import the logo image
import Logo from '../../assets/logo-dark.png'; // Update the path to your logo file

// Placeholder components for other modules (as they were not provided)
// In a real application, you would import these from their respective files.
const TaskManagement = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>Task Management Module</Text>
    <Text style={styles.moduleDescription}>This is where you can manage tasks.</Text>
  </View>
);

const DprWprReporting = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>DPR/WPR Reporting Module</Text>
    <Text style={styles.moduleDescription}>Daily and Weekly Progress Reports go here.</Text>
  </View>
);

const MaterialManagement = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>Material Management Module</Text>
    <Text style={styles.moduleDescription}>Manage construction materials.</Text>
  </View>
);

const QaQcFeatures = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>QA/QC Features Module</Text>
    <Text style={styles.moduleDescription}>Quality checklists and tracking.</Text>
  </View>
);

const SafetyManagement = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>Safety Management Module</Text>
    <Text style={styles.moduleDescription}>Incident logging and audits.</Text>
  </View>
);

const ProgressMonitoring = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>Progress Monitoring Module</Text>
    <Text style={styles.moduleDescription}>Plan vs Actual tracking.</Text>
  </View>
);

const Billing = () => (
  <View style={styles.moduleContent}>
    <Text style={styles.moduleTitle}>Billing Module</Text>
    <Text style={styles.moduleDescription}>BOQ tracking and invoicing.</Text>
  </View>
);

// Get device width for responsiveness
const { width } = Dimensions.get('window');
const IS_MOBILE = width < 768;

// --- Reusable UI Components (Defined locally for self-containment) ---
const RNButton = ({ children, onPress, disabled, style, textStyle, icon, iconSize = 20, iconColor = '#ffffff' }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.rnButton, disabled && styles.rnButtonDisabled, style]}
    disabled={disabled}
  >
    {icon && <Icon name={icon} size={iconSize} color={iconColor} style={styles.rnButtonIcon} />}
    <Text style={[styles.rnButtonText, textStyle]}>{children}</Text>
  </TouchableOpacity>
);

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
    case 'construction':
      badgeStyle.push(styles.badgeConstruction);
      badgeTextStyle.push(styles.badgeTextConstruction);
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

// Dummy Data for demonstration of workers and attendance records
// In a real application, these would come from an API or global state
const dummyWorkers = [
  { id: 'W1', name: 'Worker A', contractorId: '1', supervisorId: '3', room: 'Room 101' },
  { id: 'W2', name: 'Worker B', contractorId: '1', supervisorId: '3', room: 'Room 102' },
  { id: 'W3', name: 'Worker C', contractorId: '2', supervisorId: '4', room: 'Room 101' },
  { id: 'W4', name: 'Worker D', contractorId: '2', supervisorId: '4', room: 'Room 103' },
  { id: 'W5', name: 'Worker E', contractorId: '1', supervisorId: '3', room: 'Room 102' },
];

const dummyAttendanceRecords = [
  { workerId: 'W1', date: '2025-08-04', status: 'present', checkIn: '08:00', checkOut: '17:00' },
  { workerId: 'W2', date: '2025-08-04', status: 'late', checkIn: '08:30', checkOut: '17:00' },
  { workerId: 'W3', date: '2025-08-04', status: 'absent', checkIn: null, checkOut: null },
  { workerId: 'W4', date: '2025-08-04', status: 'present', checkIn: '08:15', checkOut: '17:15' },
  { workerId: 'W5', date: '2025-08-03', status: 'present', checkIn: '08:00', checkOut: '17:00' },
];


// --- Dummy Data ---
const dummyData = {
  projects: [
    { id: '1', name: 'Tower A Construction', progress: 75, status: 'On Track' },
    { id: '2', name: 'Basement Excavation', progress: 90, status: 'Completed' },
    { id: '3', name: 'Interior Finishing', progress: 40, status: 'Delayed' },
  ],
  upcomingTasks: [
    {
      id: 't1',
      title: 'Structural Inspection - Tower A L3',
      time: 'Today, 2:00 PM',
      priority: 'High',
      assignee: 'John Doe',
    },
    {
      id: 't2',
      title: 'Material Delivery - Cement',
      time: 'Tomorrow, 10:00 AM',
      priority: 'Medium',
      assignee: 'Site Logistics',
    },
    {
      id: 't3',
      title: 'Safety Audit - Site Perimeter',
      time: 'Fri, July 26, 9:00 AM',
      priority: 'High',
      assignee: 'Safety Officer',
    },
    {
      id: 't4',
      title: 'Weekly Progress Meeting',
      time: 'Mon, July 29, 11:00 AM',
      priority: 'Low',
      assignee: 'Project Manager',
    },
  ],
  recentActivities: [
    {
      id: 'a1',
      type: 'material',
      description: 'Cement order #C123 received.',
      time: '2 hours ago',
      status: 'success',
    },
    {
      id: 'a2',
      type: 'task',
      description: 'Task "Install electrical wiring" completed.',
      time: 'Yesterday',
      status: 'default',
    },
    {
      id: 'a3',
      type: 'report',
      description: 'DPR submitted for Tower B.',
      time: 'Yesterday',
      status: 'info',
    },
    {
      id: 'a4',
      type: 'safety',
      description: 'Minor incident reported near gate 2.',
      time: '2 days ago',
      status: 'destructive',
    },
  ],
};

// --- Bottom Navigation Bar Component ---
const BottomNavigationBar = ({ currentModule, onModuleSelect, userRole }) => {
  const getAccessibleModules = (role) => {
    // All modules with their roles
    const allModules = [
      { id: 'dashboard', title: 'Dashboard', icon: 'view-dashboard', roles: ['project-manager', 'site-manager', 'contractor'] },
      { id: 'task-management', title: 'Tasks', icon: 'clipboard-list-outline', roles: ['project-manager', 'site-manager', 'contractor', 'labour'] },
      { id: 'dpr-wpr', title: 'Reports', icon: 'file-document-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
      { id: 'labour-attendance', title: 'Attendance', icon: 'account-group-outline', roles: ['project-manager', 'site-manager', 'camp-boss'] },
      { id: 'material-management', title: 'Materials', icon: 'package-variant-closed', roles: ['project-manager', 'site-manager', 'contractor'] },
      { id: 'qa-qc', title: 'QA/QC', icon: 'shield-check-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
      { id: 'safety-management', title: 'Safety', icon: 'alert-outline', roles: ['project-manager', 'site-manager', 'contractor'] },
      { id: 'progress-monitoring', title: 'Progress', icon: 'chart-bar', roles: ['project-manager'] },
      { id: 'billing', title: 'Billing', icon: 'calculator', roles: ['project-manager', 'contractor'] },
      { id: 'Report', title: 'Report', icon: 'file-document-outline', roles: ['camp-boss'] },
      { id: 'camp-boss-dashboard', title: 'Home', icon: 'view-dashboard', roles: ['camp-boss'] },
    ];

    const filteredModules = allModules.filter(module => module.roles.includes(role));
    
    const profileModule = { id: 'profile', title: 'Profile', icon: 'account-circle-outline', roles: ['project-manager', 'site-manager', 'camp-boss', 'contractor', 'labour'] };
    if (profileModule.roles.includes(role)) {
        filteredModules.push(profileModule);
    }

    if (role === 'camp-boss') {
      // Find the modules
      const campBossDashboardModule = filteredModules.find(m => m.id === 'camp-boss-dashboard');
      const labourAttendanceModule = filteredModules.find(m => m.id === 'labour-attendance');
      const ReportModule = filteredModules.find(m => m.id === 'Report');
     
      // Create a new, ordered array
      const orderedModules = [];
      if (campBossDashboardModule) orderedModules.push(campBossDashboardModule);
      if (labourAttendanceModule) orderedModules.push(labourAttendanceModule);
     
      if (ReportModule) orderedModules.push(ReportModule);

      return orderedModules;
    }

    return filteredModules;
  };
  
  const accessibleModules = getAccessibleModules(userRole);

  return (
    <View style={styles.bottomNavigationBar}>
      {accessibleModules.map((module) => (
        <TouchableOpacity
          key={module.id}
          style={styles.bottomNavItem}
          onPress={() => onModuleSelect(module.id)}
        >
          <Icon
            name={module.icon}
            size={24}
            color={currentModule === module.id ? '#0b2247' : '#64748b'} // Active vs Inactive color
          />
          <Text
            style={[
              styles.bottomNavItemText,
              currentModule === module.id ? styles.bottomNavItemTextActive : styles.bottomNavItemTextInactive,
            ]}
          >
            {module.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};


// Main Combined Dashboard Component
const DashboardScreen = () => {
  const navigation = useNavigation();
  const route = useRoute(); // Use useRoute to access route.params

  // Get user object from route params, or default to a guest user
  const { user } = route.params || { user: { id: 'UID-000', name: 'Guest User', role: 'guest', email: 'guest@example.com', department: 'N/A', permissions: 'Limited' } }; // Added more user properties

  // --- State Declarations (moved to top of component) ---
  const [currentModule, setCurrentModule] = useState('dashboard'); // Default active module

  // States for workers and attendance records
  const [workers, setWorkers] = useState(dummyWorkers);
  const [attendanceRecords, setAttendanceRecords] = useState(dummyAttendanceRecords);


  useEffect(() => {
    if (user.role === 'camp-boss') {
      setCurrentModule('camp-boss-dashboard'); // Default to the new Camp Boss Dashboard
    } else {
      setCurrentModule('dashboard');
    }
  }, [user.role]);

  const handleModuleSelect = (moduleId) => {
      setCurrentModule(moduleId);
  };


  const handleAddWorker = (newWorkerData) => {
    const newId = `W${workers.length + 1}`; // Simple ID generation
    setWorkers([...workers, { id: newId, ...newWorkerData }]);
    console.log('New worker added:', { id: newId, ...newWorkerData });
  };

  const handleViewRoomAttendance = () => {
    console.log("Viewing room attendance...");
    // You can navigate to a new screen or change module here if a more detailed view is needed
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // Example: Navigate back to Login or Auth screen
    navigation.replace('Login'); // Assuming 'Login' is your login screen route name
  };

  // --- Function to render module-specific content ---
  const renderModuleContent = () => {
    switch (currentModule) {
      case 'dashboard':
        if (user.role === 'project-manager' || user.role === 'site-manager' || user.role === 'contractor') {
            return (
              <ScrollView contentContainerStyle={styles.scrollViewContent}>
                {/* Project Overview */}
                <Card style={styles.projectOverviewCard}>
                  <CardHeader>
                    <CardTitle>Project Overview</CardTitle>
                    <CardDescription>Status of ongoing projects.</CardDescription>
                  </CardHeader>
                  <CardContent style={styles.projectOverviewContent}>
                    {dummyData.projects.map((project, index) => (
                      <View key={project.id} style={[styles.projectItem, index === dummyData.projects.length - 1 && styles.projectItemLast]}>
                        <View style={styles.projectHeader}>
                          <Text style={styles.projectTitle}>{project.name}</Text>
                          <Badge variant={
                            project.status === 'On Track' ? 'success' :
                            project.status === 'Completed' ? 'default' :
                            'destructive'
                          }>
                            {project.status}
                          </Badge>
                        </View>
                        <View style={styles.projectProgressContainer}>
                          <View
                            style={[
                              styles.projectProgressLine,
                              { width: `${project.progress}%` },
                              project.status === 'On Track' && { backgroundColor: styles.badgeSuccess.backgroundColor },
                              project.status === 'Completed' && { backgroundColor: styles.badgeDefault.backgroundColor },
                              project.status === 'Delayed' && { backgroundColor: styles.badgeDestructive.backgroundColor },
                            ]}
                          />
                          <Text style={styles.projectProgressText}>{project.progress}%</Text>
                        </View>
                      </View>
                    ))}
                  </CardContent>
                </Card>

                {/* Upcoming Tasks */}
                <Card style={styles.upcomingTasksCard}>
                  <CardHeader>
                    <CardTitle>Upcoming Tasks</CardTitle>
                    <CardDescription>Tasks due in the coming days.</CardDescription>
                  </CardHeader>
                  <CardContent style={styles.upcomingTasksContent}>
                    {dummyData.upcomingTasks.map((task, index) => (
                      <View key={task.id} style={[styles.upcomingTaskItem, index === dummyData.upcomingTasks.length - 1 && styles.upcomingTaskItemLast]}>
                        <View style={styles.upcomingTaskHeader}>
                          <Text style={styles.upcomingTaskTitle}>{task.title}</Text>
                          <Badge variant={
                            task.priority === 'High' ? 'destructive' :
                            task.priority === 'Medium' ? 'warning' :
                            'default'
                          } style={styles.upcomingTaskPriorityBadge}>
                            {task.priority}
                          </Badge>
                        </View>
                        <View style={styles.upcomingTaskDetails}>
                          <Text style={styles.upcomingTaskTime}>
                            <Icon name="clock-outline" size={12} color={styles.upcomingTaskTimeIcon.color} style={styles.upcomingTaskTimeIcon} />
                            {task.time}
                          </Text>
                          <Text style={styles.upcomingTaskAssignee}>Assigned to: {task.assignee}</Text>
                        </View>
                      </View>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Activities */}
                <Card style={styles.recentActivitiesCard}>
                  <CardHeader>
                    <CardTitle>Recent Activities</CardTitle>
                    <CardDescription>Latest updates on site activities.</CardDescription>
                  </CardHeader>
                  <CardContent style={styles.recentActivitiesContent}>
                    {dummyData.recentActivities.map((activity, index) => (
                      <View key={activity.id} style={[styles.recentActivityItem, index === dummyData.recentActivities.length - 1 && styles.recentActivityItemLast]}>
                        <Icon
                          name={
                            activity.type === 'material' ? 'package-variant' :
                            activity.type === 'task' ? 'clipboard-check-outline' :
                            activity.type === 'report' ? 'file-document-outline' :
                            activity.type === 'safety' ? 'alert-outline' :
                            'information-outline'
                          }
                          size={20}
                          color={
                            activity.status === 'success' ? styles.badgeSuccess.backgroundColor :
                            activity.status === 'destructive' ? styles.badgeDestructive.backgroundColor :
                            styles.badgeDefault.backgroundColor
                          }
                          style={styles.activityIcon}
                        />
                        <View style={styles.activityTextContent}>
                          <Text style={styles.activityDescription}>{activity.description}</Text>
                          <Text style={styles.activityTime}>{activity.time}</Text>
                        </View>
                        <Badge variant={activity.status} style={styles.activityStatusBadge}>
                          {activity.status}
                        </Badge>
                      </View>
                    ))}
                  </CardContent>
                </Card>
              </ScrollView>
            );
        } else if (user.role === 'camp-boss' || user.role === 'labour') {
          return (
            <View style={styles.moduleContent}>
              <Text style={styles.moduleTitle}>Welcome, {user.name}!</Text>
              <Text style={styles.moduleDescription}>
                As a {user.role}, your primary focus is on Labour & Attendance.
                Please navigate to the "Labour" tab below.
              </Text>
              <RNButton
                onPress={() => setCurrentModule('labour-attendance')}
                style={{ marginTop: 20, backgroundColor: '#0b2247' }}
                textStyle={{ color: '#ffffff' }}
              >
                Go to Labour Attendance
              </RNButton>
            </View>
          );
        }
        return (
          <View style={styles.moduleContent}>
            <Text style={styles.moduleTitle}>Dashboard Access Denied</Text>
            <Text style={styles.moduleDescription}>
              You do not have permission to view the main dashboard.
            </Text>
          </View>
        );

      case 'camp-boss-dashboard': // New case for Camp Boss Dashboard
        return (
          <BossDashboard
            workers={workers}
            attendanceRecords={attendanceRecords}
            onBack={() => setCurrentModule('dashboard')} // Example: Go back to general dashboard or a specific landing for camp boss
            onAddWorker={handleAddWorker}
            onViewRoomAttendance={handleViewRoomAttendance}
          />
        );
      case 'task-management':
        return <TaskManagement />;
      case 'dpr-wpr':
        return <DprWprReporting />;
      case 'labour-attendance':
        return <LabourAttendance />;
      case 'material-management':
        return <MaterialManagement />;
      case 'qa-qc':
        return <QaQcFeatures />;
      case 'safety-management':
        return <SafetyManagement />;
      case 'progress-monitoring':
        return <ProgressMonitoring />;
      case 'billing':
        return <Billing />;
      case 'profile':
        return <ProfileScreen user={user} handleLogout={handleLogout} />;
      case 'Report':
        return <Report/>
      default:
        return (
          <View style={styles.moduleContent}>
            <Text style={styles.moduleTitle}>Select a Module from Bottom Navigation</Text>
            <Text style={styles.moduleDescription}>Content will appear here.</Text>
          </View>
        );
    }
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.mainContent}>
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <Image
              source={Logo}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Dynamic Module Content */}
          {renderModuleContent()}
        </View>
      </View>
      {/* Bottom Navigation Bar */}
      <BottomNavigationBar currentModule={currentModule} onModuleSelect={handleModuleSelect} userRole={user.role} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerSafeArea: {
    backgroundColor: '#ffffff',
    paddingTop: StatusBar.currentHeight || 0, // Adjust for status bar height
    ...Platform.select({
      web: {
        paddingTop: 0,
      },
    }),
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#f8fafc',
    position: 'relative',
    paddingBottom: 70, // Add padding for the bottom navigation bar
  },
  scrollViewContent: {
    padding: 24,
    paddingTop: Platform.OS === 'ios' ? 0 : 24,
  },
  moduleContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  moduleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0f172a',
  },
  moduleDescription: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: 7,
    paddingBottom: 5,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  logo: {
    width: 150, // Adjust the width as needed
    height: 55, // Adjust the height as needed
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',  
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flex: 1,
    maxWidth: 300,
    minWidth: 100,
  },
  searchContainerActive: {
    borderColor: '#3b82f6',
    borderWidth: 1,
  },
  searchIcon: {
    color: '#64748b',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: '#0f172a',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      },
    }),
  },
  placeholderText: {
    color: '#6b7280',
  },
  clearSearchButton: {
    marginLeft: 8,
  },
  clearSearchIcon: {
    color: '#64748b',
  },
  iconButton: {
    padding: 8,
    borderRadius: 9999,
    marginLeft: 8,
    position: 'relative',
  },
  iconPrimary: {
    color: '#0f172a',
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#ef4444',
    borderRadius: 9999,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  notificationBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      web: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      },
    }),
  },
  notificationsModal: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    width: '90%',
    maxWidth: 400,
    padding: 20,
    position: 'relative',
    ...Platform.select({
      web: {
        position: 'absolute',
        top: 60,
        right: 20,
        width: 350,
        padding: 16,
      },
    }),
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    paddingBottom: 10,
  },
  notificationItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },
  notificationItemLast: {
    borderBottomWidth: 0,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#0f172a',
    marginBottom: 4,
  },
  notificationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationTime: {
    fontSize: 12,
    color: '#64748b',
  },
  noNotificationsText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    paddingVertical: 20,
  },
  closeModalButton: {
    marginTop: 20,
    backgroundColor: '#f1f5f9',
  },
  closeModalButtonText: {
    color: '#0f172a',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 24,
  },
  cardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  cardContent: {
    padding: 16,
  },

  projectOverviewCard: {},
  projectOverviewContent: {},
  projectItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },
  projectItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
  projectProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  projectProgressText: {
    fontSize: 12,
    marginLeft: 8,
    color: '#64748b',
  },
  projectProgressLine: {
    height: 8,
    borderRadius: 9999,
  },

  upcomingTasksContent: {},
  upcomingTaskItem: {
    padding: 12,
    backgroundColor: 'rgba(241, 245, 249, 0.5)',
    borderRadius: 8,
    marginBottom: 16,
  },
  upcomingTaskItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  upcomingTaskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  upcomingTaskTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0f172a',
    flexShrink: 1,
    marginRight: 10,
  },
  upcomingTaskPriorityBadge: {},
  upcomingTaskDetails: {
    marginTop: 8,
  },
  upcomingTaskTime: {
    fontSize: 12,
    color: '#64748b',
    flexDirection: 'row',
    alignItems: 'center',
  },
  upcomingTaskTimeIcon: {
    color: '#64748b',
    marginRight: 4,
  },
  upcomingTaskAssignee: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },

  recentActivitiesCard: {
    marginBottom: 24,
  },
  recentActivitiesContent: {},
  recentActivityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },
  recentActivityItemLast: {
    borderBottomWidth: 0,
  },
  activityIcon: {
    color: '#0f172a',
    marginRight: 12,
    marginTop: 2,
  },
  activityTextContent: {
    flex: 1,
    marginRight: 12,
  },
  activityDescription: {
    fontSize: 14,
    color: '#0f172a',
  },
  activityTime: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  activityStatusBadge: {},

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
  badgeConstruction: {
    backgroundColor: '#0b2247',
  },
  badgeTextConstruction: {
    color: '#ffffff',
  },
  badgeDestructive: {
    backgroundColor: '#ef4444',
  },
  badgeTextDestructive: {
    color: '#ffffff',
  },
  badgeDefault: {
    backgroundColor: '#e2e8f0',
  },
  badgeTextDefault: {
    color: '#0f172a',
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
    backgroundColor: '#22c55e',
  },
  badgeTextSuccess: {
    color: '#ffffff',
  },
  badgeInfo: {
    backgroundColor: '#3b82f6',
  },
  badgeTextInfo: {
    color: '#ffffff',
  },
  badgeWarning: {
    backgroundColor: '#f59e0b',
  },
  badgeTextWarning: {
    color: '#ffffff',
  },

  rnButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  rnButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  rnButtonDisabled: {
    opacity: 0.6,
  },
  rnButtonIcon: {
      marginRight: 8,
  },

  // --- Bottom Navigation Bar Styles ---
  bottomNavigationBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8, // Adjust for iPhone notch
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 5,
  },
  bottomNavItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  bottomNavItemText: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  bottomNavItemTextActive: {
    color: '#0b2247',
  },
  bottomNavItemTextInactive: {
    color: '#64748b',
  },
});

export default DashboardScreen;