

// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager, ActivityIndicator, Alert, TextInput } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import axios from 'axios';

// // Enable LayoutAnimation for Android
// if (Platform.OS === 'android') {
//   if (UIManager.setLayoutAnimationEnabledExperimental) {
//     UIManager.setLayoutAnimationEnabledExperimental(true);
//   }
// }

// // --- API Configuration (Consistent with BossDashboard.jsx) ---
// const API_BASE_URL = 'http://192.168.0.135:3000'; // REPLACE with your server's IP address

// // --- UI Color and Styling Constants (copied for self-containment) ---
// const TEXT_PRIMARY_COLOR = '#1e293b';
// const TEXT_SECONDARY_COLOR = '#6b7280';
// const BORDER_COLOR = '#e2e8f0';
// const BG_COLOR = '#f8fafc';
// const CARD_BG_COLOR = '#ffffff';
// const SUCCESS_COLOR = '#22c55e';
// const DESTRUCTIVE_COLOR = '#eb2019ff';

// // Reusable components (copied for self-containment)
// const Card = ({ children, style }) => (
//   <View style={[labourAttendanceStyles.card, style]}>
//     {children}
//   </View>
// );

// const CardHeader = ({ children, style }) => (
//   <View style={[labourAttendanceStyles.cardHeader, style]}>
//     {children}
//   </View>
// );

// const CardTitle = ({ children, style }) => (
//   <Text style={[labourAttendanceStyles.cardTitle, style]}>
//     {children}
//   </Text>
// );

// const CardContent = ({ children, style }) => (
//   <View style={[labourAttendanceStyles.cardContent, style]}>
//     {children}
//   </View>
// );

// const Badge = ({ children, variant, style }) => {
//   const badgeStyle = [labourAttendanceStyles.badge, style];
//   const badgeTextStyle = [labourAttendanceStyles.badgeText];
  
//   switch (variant) {
//     case 'destructive':
//       badgeStyle.push(labourAttendanceStyles.badgeDestructive);
//       badgeTextStyle.push(labourAttendanceStyles.badgeTextDestructive);
//       break;
//     case 'success':
//       badgeStyle.push(labourAttendanceStyles.badgeSuccess);
//       badgeTextStyle.push(labourAttendanceStyles.badgeTextSuccess);
//       break;
//     default:
//       badgeStyle.push(labourAttendanceStyles.badgeDefault);
//       badgeTextStyle.push(labourAttendanceStyles.badgeTextDefault);
//   }
  
//   return (
//     <View style={badgeStyle}>
//       <Text style={badgeTextStyle}>{children}</Text>
//     </View>
//   );
// };

// // Collapsible Room Attendance List Component
// const RoomAttendanceList = ({ rooms, toggleWorkerStatus, onRoomSubmit, expandedRooms, toggleRoom }) => {
//   if (!rooms || Object.keys(rooms).length === 0) {
//     return (
//       <Card style={labourAttendanceStyles.sectionCard}>
//         <CardContent>
//           <Text style={labourAttendanceStyles.noDataText}>No attendance records for today.</Text>
//         </CardContent>
//       </Card>
//     );
//   }

//   const sortedRoomNumbers = Object.keys(rooms).sort((a, b) => {
//     const numA = parseInt(a.replace('Room ', ''));
//     const numB = parseInt(b.replace('Room ', ''));
//     return numA - numB;
//   });

//   return (
//     <Card style={labourAttendanceStyles.sectionCard}>
//       <CardContent style={labourAttendanceStyles.cardContentNoPadding}>
//         {sortedRoomNumbers.map(roomNumber => (
//           <View key={roomNumber} style={labourAttendanceStyles.roomContainer}>
//             <TouchableOpacity
//               onPress={() => toggleRoom(roomNumber)}
//               style={labourAttendanceStyles.roomHeader}
//             >
//               <View style={labourAttendanceStyles.roomHeaderContent}>
//                 {/* <Icon name="door" size={20} color={TEXT_PRIMARY_COLOR} /> */}
//                 <Text style={labourAttendanceStyles.roomName}>
//                   {roomNumber} ({rooms[roomNumber] ? rooms[roomNumber].length : 0})
//                 </Text>
//               </View>
//               <View style={labourAttendanceStyles.roomHeaderActions}>
//                 <Icon
//                   name={expandedRooms[roomNumber] ? "chevron-up" : "chevron-down"}
//                   size={24}
//                   color={TEXT_SECONDARY_COLOR}
//                 />
//               </View>
//             </TouchableOpacity>
//             {expandedRooms[roomNumber] && (
//               <View style={labourAttendanceStyles.workersList}>
//                 {rooms[roomNumber] && rooms[roomNumber].map(worker => (
//                   <TouchableOpacity key={worker.id} style={labourAttendanceStyles.workerCard} onPress={() => toggleWorkerStatus(worker.id)}>
//                     <View style={labourAttendanceStyles.workerCardContent}>
//                       <View style={labourAttendanceStyles.textColumn}>
//                         <Text style={labourAttendanceStyles.workerName}>{worker.name}</Text>
//                         <Text style={labourAttendanceStyles.workerDetails}>ID: {worker.id}</Text>
//                       </View>
//                       <View style={labourAttendanceStyles.statusColumn}>
//                         <Badge variant={worker.status === 'present' ? 'success' : 'destructive'}>
//                           {worker.status.toUpperCase()}
//                         </Badge>
//                         {worker.check_in_time && <Text style={labourAttendanceStyles.attendanceTime}>In: {new Date(worker.check_in_time).toLocaleTimeString()}</Text>}
//                       </View>
//                     </View>
//                   </TouchableOpacity>
//                 ))}
//               </View>
//             )}
//           </View>
//         ))}
//       </CardContent>
//     </Card>
//   );
// };


// export const LabourAttendance = ({ onBack }) => {
//   const [rooms, setRooms] = useState({});
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [expandedRooms, setExpandedRooms] = useState({});

//   const toggleRoom = (roomNumber) => {
//     LayoutAnimation.configureNext({
//       duration: 300,
//       create: { type: LayoutAnimation.Types.easeIn, property: LayoutAnimation.Properties.opacity },
//       update: { type: LayoutAnimation.Types.easeInEaseOut },
//       delete: { type: LayoutAnimation.Types.easeIn, property: LayoutAnimation.Properties.opacity },
//     });
//     setExpandedRooms(prevState => ({
//       ...prevState,
//       [roomNumber]: !prevState[roomNumber]
//     }));
//   };

//   const fetchAttendanceData = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.get(`${API_BASE_URL}/api/attendance`);
//       setRooms(response.data.rooms);
//     } catch (e) {
//       console.error("Failed to fetch attendance data:", e);
//       setError(e);
//       Alert.alert("Error", "Failed to fetch attendance data.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAttendanceData();
//   }, []);

//   const toggleWorkerStatus = async (workerId) => {
//     try {
//       await axios.post(`${API_BASE_URL}/api/attendance/toggle`, { workerId });
      
//       setRooms(prevRooms => {
//         const newRooms = { ...prevRooms };

//         for (const room in newRooms) {
//           const workerIndex = newRooms[room].findIndex(w => w.id === workerId);
//           if (workerIndex !== -1) {
//             const currentStatus = newRooms[room][workerIndex].status;
//             const newStatus = currentStatus === 'present' ? 'absent' : 'present';
            
//             const updatedWorker = {
//               ...newRooms[room][workerIndex],
//               status: newStatus,
//               check_in_time: newStatus === 'present' ? new Date().toISOString() : null,
//             };

//             newRooms[room] = [
//               ...newRooms[room].slice(0, workerIndex),
//               updatedWorker,
//               ...newRooms[room].slice(workerIndex + 1),
//             ];
//             break;
//           }
//         }
//         return newRooms;
//       });

//     } catch (e) {
//       console.error('Error toggling worker status:', e);
//       Alert.alert("Error", "Failed to toggle worker status.");
//     }
//   };

//   const submitRoomAttendance = async (roomNumber) => {
//     const roomWorkers = rooms[roomNumber];
//     if (!roomWorkers) {
//       Alert.alert("Error", "Room not found.");
//       return;
//     }
  
//     const absentWorkers = roomWorkers.filter(worker => worker.status === 'absent');
//     if (absentWorkers.length === 0) {
//       Alert.alert("Info", `All workers in ${roomNumber} are already present.`);
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const togglePromises = absentWorkers.map(worker => 
//         axios.post(`${API_BASE_URL}/api/attendance/toggle`, { workerId: worker.id })
//       );
  
//       await Promise.all(togglePromises);
  
//       fetchAttendanceData();
//       Alert.alert("Success", `Attendance for ${roomNumber} submitted.`);
//     } catch (e) {
//       console.error('Error submitting room attendance:', e);
//       Alert.alert("Error", "Failed to submit room attendance.");
//     } finally {
//       setIsLoading(false);
//     }
//   };
  

//   if (isLoading) {
//     return (
//       <View style={[labourAttendanceStyles.container, labourAttendanceStyles.loadingContainer]}>
//         <ActivityIndicator size="large" color={TEXT_PRIMARY_COLOR} />
//         <Text style={labourAttendanceStyles.loadingText}>Loading attendance data...</Text>
//       </View>
//     );
//   }

//   if (error) {
//     return (
//       <View style={labourAttendanceStyles.container}>
//         <Text style={labourAttendanceStyles.errorText}>An error occurred while loading data.</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={labourAttendanceStyles.container}>
//       <View style={labourAttendanceStyles.header}>
//         <TouchableOpacity onPress={onBack} style={labourAttendanceStyles.backButton}>
//           {/* <Icon name="arrow-left" size={24} color={TEXT_PRIMARY_COLOR} /> */}
//         </TouchableOpacity>
//         <Text style={labourAttendanceStyles.title}>Labour Attendance</Text>
//       </View>

//       <RoomAttendanceList 
//         rooms={rooms} 
//         toggleWorkerStatus={toggleWorkerStatus} 
//         onRoomSubmit={submitRoomAttendance}
//         expandedRooms={expandedRooms}
//         toggleRoom={toggleRoom}
//       />
//     </ScrollView>
//   );
// };

// const labourAttendanceStyles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 16,
//     backgroundColor: BG_COLOR,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     marginTop: 10,
//     color: TEXT_PRIMARY_COLOR,
//   },
//   errorText: {
//     fontSize: 16,
//     color: DESTRUCTIVE_COLOR,
//     textAlign: 'center',
//     marginTop: 20,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   backButton: {
//     marginRight: 10,
//     padding: 5,
//   },
//   title: {
//     fontSize: 12,
//     fontWeight: 'bold',
//     color: TEXT_PRIMARY_COLOR,
//   },
//   sectionCard: {
//     marginBottom: 20,
//   },
//   // Collapsible list styles
//   card: {
//     backgroundColor: CARD_BG_COLOR,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: BORDER_COLOR,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   cardHeader: {
//     padding: 16,
//     borderBottomWidth: 1,
//     borderColor: BORDER_COLOR,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: TEXT_PRIMARY_COLOR,
//   },
//   cardContent: {
//     padding: 16,
//   },
//   cardContentNoPadding: {
//     padding: 0,
//   },
//   roomContainer: {
//     borderBottomWidth: 1,
//     borderColor: BORDER_COLOR,
//   },
//   roomHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 16,
//     paddingHorizontal: 16,
//   },
//   roomHeaderContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   roomHeaderActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   roomName: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: TEXT_PRIMARY_COLOR,
//     marginLeft: 12,
//   },
//   workersList: {
//     padding: 16,
//     borderTopWidth: 1,
//     borderColor: BORDER_COLOR,
//     backgroundColor: BG_COLOR,
//   },
//   workerCard: {
//     backgroundColor: CARD_BG_COLOR,
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: BORDER_COLOR,
//   },
//   workerCardContent: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     width: '100%',
//   },
//   textColumn: {
//     flex: 1,
//   },
//   workerName: {
//     fontSize: 12,
//     // fontWeight: '600',
//     color: TEXT_PRIMARY_COLOR,
//   },
//   workerDetails: {
//     fontSize: 12,
//     color: TEXT_SECONDARY_COLOR,
//     marginTop: 4,
//   },
//   statusColumn: {
//     alignItems: 'flex-end',
//   },
//   attendanceTime: {
//     fontSize: 12,
//     color: TEXT_SECONDARY_COLOR,
//     marginTop: 4,
//   },
//   noDataText: {
//     fontSize: 14,
//     color: TEXT_SECONDARY_COLOR,
//     textAlign: 'center',
//     paddingVertical: 10,
//   },
//   // Badge styles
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
//   badgeDestructive: {
//     backgroundColor: DESTRUCTIVE_COLOR,
//   },
//   badgeTextDestructive: {
//     color: '#ffffff',
//   },
//   badgeSuccess: {
//     backgroundColor: SUCCESS_COLOR,
//   },
//   badgeTextSuccess: {
//     color: '#ffffff',
//   },
//   badgeDefault: {
//     backgroundColor: BORDER_COLOR,
//   },
//   badgeTextDefault: {
//     color: TEXT_PRIMARY_COLOR,
//   },
// });
// export default LabourAttendance;


//**************************** */
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager, ActivityIndicator, Alert, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

// --- API Configuration (Consistent with BossDashboard.jsx) ---
// const API_BASE_URL = 'http://192.168.0.135:3000'; // REPLACE with your server's IP address
const API_BASE_URL = "https://lodha-backend-service-827873548238.asia-south1.run.app";
// --- UI Color and Styling Constants (copied for self-containment) ---
const TEXT_PRIMARY_COLOR = '#1e293b';
const TEXT_SECONDARY_COLOR = '#6b7280';
const BORDER_COLOR = '#e2e8f0';
const BG_COLOR = '#f8fafc';
const CARD_BG_COLOR = '#ffffff';
const SUCCESS_COLOR = '#22c55e';
const DESTRUCTIVE_COLOR = '#eb2019ff';

// Reusable components (copied for self-containment)
const Card = ({ children, style }) => (
  <View style={[labourAttendanceStyles.card, style]}>
    {children}
  </View>
);

const CardHeader = ({ children, style }) => (
  <View style={[labourAttendanceStyles.cardHeader, style]}>
    {children}
  </View>
);

const CardTitle = ({ children, style }) => (
  <Text style={[labourAttendanceStyles.cardTitle, style]}>
    {children}
  </Text>
);

const CardContent = ({ children, style }) => (
  <View style={[labourAttendanceStyles.cardContent, style]}>
    {children}
  </View>
);

const Badge = ({ children, variant, style }) => {
  const badgeStyle = [labourAttendanceStyles.badge, style];
  const badgeTextStyle = [labourAttendanceStyles.badgeText];
  
  switch (variant) {
    case 'destructive':
      badgeStyle.push(labourAttendanceStyles.badgeDestructive);
      badgeTextStyle.push(labourAttendanceStyles.badgeTextDestructive);
      break;
    case 'success':
      badgeStyle.push(labourAttendanceStyles.badgeSuccess);
      badgeTextStyle.push(labourAttendanceStyles.badgeTextSuccess);
      break;
    default:
      badgeStyle.push(labourAttendanceStyles.badgeDefault);
      badgeTextStyle.push(labourAttendanceStyles.badgeTextDefault);
  }
  
  return (
    <View style={badgeStyle}>
      <Text style={badgeTextStyle}>{children}</Text>
    </View>
  );
};

// Collapsible Room Attendance List Component
const RoomAttendanceList = ({ rooms, toggleWorkerStatus, expandedRooms, toggleRoom }) => {
  if (!rooms || Object.keys(rooms).length === 0) {
    return (
      <Card style={labourAttendanceStyles.sectionCard}>
        <CardContent>
          <Text style={labourAttendanceStyles.noDataText}>No attendance records for today.</Text>
        </CardContent>
      </Card>
    );
  }

  const sortedRoomNumbers = Object.keys(rooms).sort((a, b) => {
    const numA = parseInt(a.replace('Room ', ''));
    const numB = parseInt(b.replace('Room ', ''));
    return numA - numB;
  });

  return (
    <Card style={labourAttendanceStyles.sectionCard}>
      <CardContent style={labourAttendanceStyles.cardContentNoPadding}>
        {sortedRoomNumbers.map(roomNumber => (
          <View key={roomNumber} style={labourAttendanceStyles.roomContainer}>
            <TouchableOpacity
              onPress={() => toggleRoom(roomNumber)}
              style={labourAttendanceStyles.roomHeader}
            >
              <View style={labourAttendanceStyles.roomHeaderContent}>
                <Text style={labourAttendanceStyles.roomName}>
                  {roomNumber} ({rooms[roomNumber] ? rooms[roomNumber].length : 0})
                </Text>
              </View>
              <View style={labourAttendanceStyles.roomHeaderActions}>
                <Icon
                  name={expandedRooms[roomNumber] ? "chevron-up" : "chevron-down"}
                  size={24}
                  color={TEXT_SECONDARY_COLOR}
                />
              </View>
            </TouchableOpacity>
            {expandedRooms[roomNumber] && (
              <View style={labourAttendanceStyles.workersList}>
                {rooms[roomNumber] && rooms[roomNumber].map(worker => (
                  <TouchableOpacity key={worker.id} style={labourAttendanceStyles.workerCard} onPress={() => toggleWorkerStatus(worker.id)}>
                    <View style={labourAttendanceStyles.workerCardContent}>
                      <View style={labourAttendanceStyles.textColumn}>
                        <Text style={labourAttendanceStyles.workerName}>{worker.name}</Text>
                        <Text style={labourAttendanceStyles.workerDetails}>ID: {worker.id}</Text>
                      </View>
                      <View style={labourAttendanceStyles.statusColumn}>
                        <Badge variant={worker.status === 'present' ? 'success' : 'destructive'}>
                          {worker.status.toUpperCase()}
                        </Badge>
                        {worker.check_in_time && <Text style={labourAttendanceStyles.attendanceTime}>In: {new Date(worker.check_in_time).toLocaleTimeString()}</Text>}
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}
      </CardContent>
    </Card>
  );
};


export const LabourAttendance = ({ onBack }) => {
  const [rooms, setRooms] = useState({});
  const [filteredRooms, setFilteredRooms] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedRooms, setExpandedRooms] = useState({});
  const [searchQuery, setSearchQuery] = useState('');


  const filterWorkers = (query) => {
    const lowercasedQuery = query.toLowerCase();
    const newFilteredRooms = {};

    for (const roomNumber in rooms) {
      if (rooms[roomNumber]) {
        const filteredWorkers = rooms[roomNumber].filter(worker =>
          worker.name.toLowerCase().includes(lowercasedQuery) || 
          worker.id.toString().includes(lowercasedQuery)
        );

        if (filteredWorkers.length > 0) {
          newFilteredRooms[roomNumber] = filteredWorkers;
        }
      }
    }
    setFilteredRooms(newFilteredRooms);
  };

  useEffect(() => {
    filterWorkers(searchQuery);
  }, [searchQuery, rooms]);

  const toggleRoom = (roomNumber) => {
    LayoutAnimation.configureNext({
      duration: 300,
      create: { type: LayoutAnimation.Types.easeIn, property: LayoutAnimation.Properties.opacity },
      update: { type: LayoutAnimation.Types.easeInEaseOut },
      delete: { type: LayoutAnimation.Types.easeIn, property: LayoutAnimation.Properties.opacity },
    });
    setExpandedRooms(prevState => ({
      ...prevState,
      [roomNumber]: !prevState[roomNumber]
    }));
  };

  const fetchAttendanceData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/attendance`);
      setRooms(response.data.rooms);
    } catch (e) {
      console.error("Failed to fetch attendance data:", e);
      setError(e);
      Alert.alert("Error", "Failed to fetch attendance data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendanceData();
  }, []);

  const toggleWorkerStatus = async (workerId) => {
    try {
      await axios.post(`${API_BASE_URL}/api/attendance/toggle`, { workerId });
      
      setRooms(prevRooms => {
        const newRooms = { ...prevRooms };

        for (const room in newRooms) {
          const workerIndex = newRooms[room].findIndex(w => w.id === workerId);
          if (workerIndex !== -1) {
            const currentStatus = newRooms[room][workerIndex].status;
            const newStatus = currentStatus === 'present' ? 'absent' : 'present';
            
            const updatedWorker = {
              ...newRooms[room][workerIndex],
              status: newStatus,
              check_in_time: newStatus === 'present' ? new Date().toISOString() : null,
            };

            newRooms[room] = [
              ...newRooms[room].slice(0, workerIndex),
              updatedWorker,
              ...newRooms[room].slice(workerIndex + 1),
            ];
            break;
          }
        }
        return newRooms;
      });

    } catch (e) {
      console.error('Error toggling worker status:', e);
      Alert.alert("Error", "Failed to toggle worker status.");
    }
  };

  const submitRoomAttendance = async (roomNumber) => {
    const roomWorkers = rooms[roomNumber];
    if (!roomWorkers) {
      Alert.alert("Error", "Room not found.");
      return;
    }
    
    const absentWorkers = roomWorkers.filter(worker => worker.status === 'absent');
    if (absentWorkers.length === 0) {
      Alert.alert("Info", `All workers in ${roomNumber} are already present.`);
      return;
    }

    setIsLoading(true);
    try {
      const togglePromises = absentWorkers.map(worker => 
        axios.post(`${API_BASE_URL}/api/attendance/toggle`, { workerId: worker.id })
      );
    
      await Promise.all(togglePromises);
    
      fetchAttendanceData();
      Alert.alert("Success", `Attendance for ${roomNumber} submitted.`);
    } catch (e) {
      console.error('Error submitting room attendance:', e);
      Alert.alert("Error", "Failed to submit room attendance.");
    } finally {
      setIsLoading(false);
    }
  };
    

  if (isLoading) {
    return (
      <View style={[labourAttendanceStyles.container, labourAttendanceStyles.loadingContainer]}>
        <ActivityIndicator size="large" color={TEXT_PRIMARY_COLOR} />
        <Text style={labourAttendanceStyles.loadingText}>Loading attendance data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={labourAttendanceStyles.container}>
        <Text style={labourAttendanceStyles.errorText}>An error occurred while loading data.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={labourAttendanceStyles.container}>
      <View style={labourAttendanceStyles.header}>
        <TouchableOpacity onPress={onBack} style={labourAttendanceStyles.backButton}>
          {/* <Icon name="arrow-left" size={24} color={TEXT_PRIMARY_COLOR} /> */}
        </TouchableOpacity>
        <Text style={labourAttendanceStyles.title}>Labour Attendance</Text>
      </View>

      <View style={labourAttendanceStyles.searchContainer}>
        <Icon name="magnify" size={20} color={TEXT_SECONDARY_COLOR} style={labourAttendanceStyles.searchIcon} />
        <TextInput
          style={labourAttendanceStyles.searchInput}
          placeholder="Search by name or ID..."
          placeholderTextColor={TEXT_SECONDARY_COLOR}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <RoomAttendanceList 
        rooms={filteredRooms} 
        toggleWorkerStatus={toggleWorkerStatus} 
        onRoomSubmit={submitRoomAttendance}
        expandedRooms={expandedRooms}
        toggleRoom={toggleRoom}
      />
    </ScrollView>
  );
};

const labourAttendanceStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: BG_COLOR,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: TEXT_PRIMARY_COLOR,
  },
  errorText: {
    fontSize: 16,
    color: DESTRUCTIVE_COLOR,
    textAlign: 'center',
    marginTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    padding: 5,
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    color: TEXT_PRIMARY_COLOR,
  },
  sectionCard: {
    marginBottom: 20,
  },
  // Collapsible list styles
  card: {
    backgroundColor: CARD_BG_COLOR,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: BORDER_COLOR,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: TEXT_PRIMARY_COLOR,
  },
  cardContent: {
    padding: 16,
  },
  cardContentNoPadding: {
    padding: 0,
  },
  roomContainer: {
    borderBottomWidth: 1,
    borderColor: BORDER_COLOR,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  roomHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roomHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roomName: {
    fontSize: 12,
    fontWeight: '600',
    color: TEXT_PRIMARY_COLOR,
  },
  workersList: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: BORDER_COLOR,
    backgroundColor: BG_COLOR,
  },
  workerCard: {
    backgroundColor: CARD_BG_COLOR,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
  },
  workerCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  textColumn: {
    flex: 1,
  },
  workerName: {
    fontSize: 12,
    fontWeight: '600',
    color: TEXT_PRIMARY_COLOR,
  },
  workerDetails: {
    fontSize: 12,
    color: TEXT_SECONDARY_COLOR,
    marginTop: 4,
  },
  statusColumn: {
    alignItems: 'flex-end',
  },
  attendanceTime: {
    fontSize: 10,
    color: TEXT_SECONDARY_COLOR,
    marginTop: 4,
  },
  noDataText: {
    fontSize: 11,
    color: TEXT_SECONDARY_COLOR,
    textAlign: 'center',
    paddingVertical: 10,
  },
  // Badge styles
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    minWidth: 60,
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
  badgeSuccess: {
    backgroundColor: SUCCESS_COLOR,
  },
  badgeTextSuccess: {
    color: '#ffffff',
  },
  badgeDefault: {
    backgroundColor: BORDER_COLOR,
  },
  badgeTextDefault: {
    color: TEXT_PRIMARY_COLOR,
  },
  // Search bar styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG_COLOR,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: TEXT_PRIMARY_COLOR,
    fontSize: 12,
  },
});
export default LabourAttendance;