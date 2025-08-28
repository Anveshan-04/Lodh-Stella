


// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Platform, Linking, Alert, NativeModules } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import axios from 'axios';
// import RNHTMLtoPDF from 'react-native-html-to-pdf';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import FileViewer from 'react-native-file-viewer';
// import RNFetchBlob from 'react-native-blob-util';

// // --- API Configuration ---
// const API_BASE_URL = 'http://192.168.0.135:3000'; // REPLACE with your server's IP address

// // const API_BASE_URL = 'http://localhost:3000';


// // --- UI Color and Styling Constants ---
// const TEXT_PRIMARY_COLOR = '#1e293b';
// const TEXT_SECONDARY_COLOR = '#6b7280';
// const BORDER_COLOR = '#e2e8f0';
// const BG_COLOR = '#f8fafc';
// const CARD_BG_COLOR = '#ffffff';
// const DESTRUCTIVE_COLOR = '#ef4444';
// const INFO_COLOR = '#3b82f6';
// const OVERLAY_COLOR = 'rgba(0, 0, 0, 0.5)';
// const SUCCESS_COLOR = '#22c55e';

// // Custom Card component for consistent styling
// const Card = ({ children, style }) => (
//   <View style={[reportStyles.card, style]}>
//     {children}
//   </View>
// );

// // Custom CardContent component for consistent padding
// const CardContent = ({ children, style }) => (
//   <View style={[reportStyles.cardContent, style]}>
//     {children}
//   </View>
// );

// // Report card component
// const ReportCard = ({ report, onGeneratePdf }) => {
//   const formattedDate = new Date(report.date).toLocaleDateString();

//   return (
//     <Card style={reportStyles.reportCard}>
//       <CardContent style={reportStyles.reportCardContent}>
//         <View style={reportStyles.reportDetails}>
//           <Text style={reportStyles.reportTitle}>{report.title}</Text>
//           <Text style={reportStyles.reportDate}>Report Date: {formattedDate}</Text>
//         </View>
//         <TouchableOpacity
//           style={reportStyles.generateButton}
//           onPress={() => onGeneratePdf(report)}
//         >
//           <Icon name="file-pdf-box" size={24} color="#ffffff" />
//         </TouchableOpacity>
//       </CardContent>
//     </Card>
//   );
// };

// const { ManageExternalStorage } = NativeModules;

// const checkAndRequestStoragePermission = async () => {
//   try {
//     const hasPermission = await ManageExternalStorage.hasPermission();
//     if (!hasPermission) {
//       Alert.alert(
//         'Permission Required',
//         'Storage permission is needed to save the PDF file. Please grant the permission in the app settings.',
//         [
//           { text: 'Cancel', style: 'cancel' },
//           { text: 'Go to Settings', onPress: () => ManageExternalStorage.requestPermission() }
//         ]
//       );
//       return false;
//     }
//     return true;
//   } catch (error) {
//     console.error('Error checking permission:', error);
//     Alert.alert('Error', 'Failed to check storage permission.');
//     return false;
//   }
// };

// const Reports = ({ navigation }) => {
//   const [reports, setReports] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchReports = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const response = await axios.get(`${API_BASE_URL}/api/reports`);
//       setReports(response.data);
//     } catch (err) {
//       console.error("Error fetching reports:", err);
//       setError("Failed to fetch reports. Please check your network connection.");
//     } finally {
//       setIsLoading(false);
//     }
//   };
  
//   const generatePdf = async (report) => {
//     try {
//       const hasPermission = await checkAndRequestStoragePermission();
//       if (!hasPermission) {
//         return;
//       }

//       let labourersData = [];
//       console.log('Raw labourers data from report:', report.labourers);
      
//       if (report.labourers) {
//         if (typeof report.labourers === 'string') {
//           try {
//             const parsedData = JSON.parse(report.labourers);
//             if (Array.isArray(parsedData)) {
//               labourersData = parsedData;
//             } else {
//               console.warn('Parsed data is not a valid array:', parsedData);
//             }
//           } catch (parseError) {
//             console.error('Error parsing labourers data string:', parseError);
//           }
//         } else if (Array.isArray(report.labourers)) {
//           labourersData = report.labourers;
//         }
//       }
      
//       console.log('Final labourersData after processing:', labourersData);

//       const formattedDate = new Date(report.date).toLocaleDateString();

//       const tableRows = labourersData.length > 0 ? labourersData.map(labourer => {
//           const status = labourer.status ? labourer.status.charAt(0).toUpperCase() + labourer.status.slice(1) : 'Absent';
//           let statusClass = '';
//           if (status.toLowerCase() === 'present') {
//               statusClass = 'status-present';
//           } else if (status.toLowerCase() === 'absent') {
//               statusClass = 'status-absent';
//           } else if (status.toLowerCase() === 'late') {
//               statusClass = 'status-late';
//           }
//           return `
//           <tr>
//               <td>${labourer?.id || 'N/A'}</td>
//               <td>${labourer?.name || 'N/A'}</td>
//               <td>${labourer?.designation || 'N/A'}</td>
//               <td>${labourer?.vendor || 'N/A'}</td>
//               <td>${labourer?.incharge || 'N/A'}</td>
//               <td class="${statusClass}">${status}</td>
//           </tr>
//           `;
//       }).join('') : `<tr><td colspan="6" style="text-align:center;">No data available for this report.</td></tr>`;
      
//       const htmlContent = `
//         <html>
//         <head>
//         <style>
//             body {
//               font-family: Arial, sans-serif;
//               color: #333;
//               padding: 20px;
//             }
//             h1 {
//               text-align: center;
//               color: #1e293b;
//               font-size: 24px;
//               margin-bottom: 20px;
//             }
//             table {
//               width: 100%;
//               border-collapse: collapse;
//               margin: 20px 0;
//               box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//               border-radius: 8px;
//               overflow: hidden;
//             }
//             th, td {
//               padding: 12px 15px;
//               text-align: left;
//               border-bottom: 1px solid #ddd;
//             }
//             th {
//               background-color: #f2f2f2;
//               color: #1e293b;
//               font-weight: bold;
//               text-transform: uppercase;
//               letter-spacing: 0.5px;
//             }
//             tbody tr:nth-child(even) {
//               background-color: #f8f8f8;
//             }
//             .status-present {
//               color: #22c55e;
//               font-weight: bold;
//             }
//             .status-absent {
//               color: #ef4444;
//               font-weight: bold;
//             }
//             .status-late {
//               color: #eab308;
//               font-weight: bold;
//             }
//         </style>
//         </head>
//         <body>
//         <h1>Labourer Report - ${formattedDate}</h1>
//         <table>
//             <thead>
//                 <tr>
//                     <th>ID</th>
//                     <th>Name</th>
//                     <th>Designation</th>
//                     <th>Vendor</th>
//                     <th>Incharge</th>
//                     <th>Status</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 ${tableRows}
//             </tbody>
//         </table>
//         </body>
//         </html>
//       `;
//       console.log('HTML content for PDF:', htmlContent);
      
//       const tempDirectory = RNFetchBlob.fs.dirs.CacheDir;
//       const options = {
//         html: htmlContent,
//         fileName: `labourer_report_${formattedDate.replace(/\//g, '_')}`,
//         directory: tempDirectory,
//       };

//       const dirExists = await RNFetchBlob.fs.exists(tempDirectory);
//       if (!dirExists) {
//         await RNFetchBlob.fs.mkdir(tempDirectory);
//       }
//       const file = await RNHTMLtoPDF.convert(options);
//       const pdfPath = file.filePath;

//       if (Platform.OS === 'android' && pdfPath) {
//         const downloadPath = `${RNFetchBlob.fs.dirs.DownloadDir}/${options.fileName}.pdf`;
        
//         await RNFetchBlob.fs.cp(pdfPath, downloadPath);

//         RNFetchBlob.android.addCompleteDownload({
//           title: `${options.fileName}.pdf`,
//           description: 'Download complete',
//           mime: 'application/pdf',
//           path: downloadPath,
//           showNotification: true,
//         })
//         .then(() => {
//           Alert.alert('Success', `PDF has been saved to your downloads and a notification is displayed.`);
//         })
//         .catch((error) => {
//           console.error('Error adding file to download manager:', error);
//           Alert.alert('Error', 'Failed to add download notification.');
//         });

//         await RNFetchBlob.fs.unlink(pdfPath);

//       } else if (Platform.OS === 'ios' && pdfPath) {
//         FileViewer.open(pdfPath)
//           .then(() => {
//             Alert.alert('Success', 'PDF has been generated and is now open.');
//           })
//           .catch((error) => {
//             console.error('Error opening file with FileViewer:', error);
//             Alert.alert('Error', 'Failed to open the PDF file.');
//           });
//       }

//     } catch (error) {
//       console.error('An error occurred during PDF generation:', error);
//       Alert.alert('Error', 'An unexpected error occurred during PDF generation.');
//     }
//   };
  
//   useEffect(() => {
//     fetchReports();
//   }, []);

//   if (isLoading) {
//     return (
//       <View style={[reportStyles.container, reportStyles.center]}>
//         <ActivityIndicator size="large" color={TEXT_PRIMARY_COLOR} />
//         <Text style={reportStyles.loadingText}>Loading reports...</Text>
//       </View>
//     );
//   }

//   if (error) {
//     return (
//       <View style={[reportStyles.container, reportStyles.center]}>
//         <Icon name="alert-circle-outline" size={48} color={DESTRUCTIVE_COLOR} />
//         <Text style={reportStyles.errorText}>{error}</Text>
//         <TouchableOpacity style={reportStyles.retryButton} onPress={fetchReports}>
//           <Text style={reportStyles.retryButtonText}>Retry</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   if (reports.length === 0) {
//     return (
//       <View style={[reportStyles.container, reportStyles.center]}>
//         <Icon name="information-outline" size={48} color={INFO_COLOR} />
//         <Text style={reportStyles.infoText}>No reports available.</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={reportStyles.safeArea}>
//       <ScrollView contentContainerStyle={reportStyles.scrollContainer}>
//         <View style={reportStyles.header}>
//           <Text style={reportStyles.headerTitle}>Attendance Reports</Text>
//         </View>
//         <View style={reportStyles.reportsList}>
//           {reports.map((report, index) => (
//             <ReportCard key={index} report={report} onGeneratePdf={generatePdf} />
//           ))}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const reportStyles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: BG_COLOR },
//   scrollContainer: { padding: 16, paddingBottom: 80 },
//   container: { flex: 1, backgroundColor: BG_COLOR },
//   center: { justifyContent: 'center', alignItems: 'center' },
//   header: { marginBottom: 20 },
//   headerTitle: { fontSize: 13, fontWeight: 'bold', color: TEXT_PRIMARY_COLOR, textAlign: 'center' },
//   reportsList: { gap: 12 },
//   reportCard: { borderRadius: 8, overflow: 'hidden' },
//   reportCardContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
//   reportDetails: { flex: 1 },
//   reportTitle: { fontSize: 12, fontWeight: 'bold', color: TEXT_PRIMARY_COLOR },
//   reportDate: { fontSize: 11, color: TEXT_SECONDARY_COLOR, marginTop: 4 },
//   generateButton: {
//     backgroundColor: TEXT_PRIMARY_COLOR,
//     padding: 12,
//     borderRadius: 8,
//   },
//   loadingText: { marginTop: 10, fontSize: 16, color: TEXT_SECONDARY_COLOR },
//   errorText: { marginTop: 10, fontSize: 16, color: DESTRUCTIVE_COLOR, textAlign: 'center' },
//   infoText: { marginTop: 10, fontSize: 16, color: INFO_COLOR, textAlign: 'center' },
//   retryButton: {
//     marginTop: 20,
//     backgroundColor: INFO_COLOR,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 8,
//   },
//   retryButtonText: { color: 'white', fontWeight: 'bold' },
// });

// export default Reports;


///





import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Platform, Linking, Alert, NativeModules, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import { SafeAreaView } from 'react-native-safe-area-context';
import FileViewer from 'react-native-file-viewer';
import RNFetchBlob from 'react-native-blob-util';

// --- API Configuration ---
// const API_BASE_URL = 'http://192.168.0.135:3000'; // REPLACE with your server's IP address
const API_BASE_URL = "https://lodha-backend-service-827873548238.asia-south1.run.app";
// const API_BASE_URL = 'http://localhost:3000';


// --- UI Color and Styling Constants ---
const TEXT_PRIMARY_COLOR = '#1e293b';
const TEXT_SECONDARY_COLOR = '#6b7280';
const BORDER_COLOR = '#e2e8f0';
const BG_COLOR = '#f8fafc';
const CARD_BG_COLOR = '#ffffff';
const DESTRUCTIVE_COLOR = '#ef4444';
const INFO_COLOR = '#3b82f6';
const OVERLAY_COLOR = 'rgba(0, 0, 0, 0.5)';
const SUCCESS_COLOR = '#22c55e';

// Custom Card component for consistent styling
const Card = ({ children, style }) => (
  <View style={[reportStyles.card, style]}>
    {children}
  </View>
);

// Custom CardContent component for consistent padding
const CardContent = ({ children, style }) => (
  <View style={[reportStyles.cardContent, style]}>
    {children}
  </View>
);

// Report card component
const ReportCard = ({ report, onGeneratePdf }) => {
  const formattedDate = new Date(report.date).toLocaleDateString();

  return (
    <Card style={reportStyles.reportCard}>
      <CardContent style={reportStyles.reportCardContent}>
        <View style={reportStyles.reportDetails}>
          <Text style={reportStyles.reportTitle}>{report.title}</Text>
          <Text style={reportStyles.reportDate}>Report Date: {formattedDate}</Text>
        </View>
        <TouchableOpacity
          style={reportStyles.generateButton}
          onPress={() => onGeneratePdf(report)}
        >
          <Icon name="file-pdf-box" size={24} color="#ffffff" />
        </TouchableOpacity>
      </CardContent>
    </Card>
  );
};

const { ManageExternalStorage } = NativeModules;

const checkAndRequestStoragePermission = async () => {
  try {
    const hasPermission = await ManageExternalStorage.hasPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission Required',
        'Storage permission is needed to save the PDF file. Please grant the permission in the app settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Go to Settings', onPress: () => ManageExternalStorage.requestPermission() }
        ]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error checking permission:', error);
    Alert.alert('Error', 'Failed to check storage permission.');
    return false;
  }
};

const Reports = ({ navigation }) => {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchReports = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/reports`);
      setReports(response.data);
      setFilteredReports(response.data);
    } catch (err) {
      console.error("Error fetching reports:", err);
      setError("Failed to fetch reports. Please check your network connection.");
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    const filtered = reports.filter(report =>
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      new Date(report.date).toLocaleDateString().includes(searchQuery)
    );
    setFilteredReports(filtered);
  }, [searchQuery, reports]);

  const generatePdf = async (report) => {
    try {
      const hasPermission = await checkAndRequestStoragePermission();
      if (!hasPermission) {
        return;
      }

      let labourersData = [];
      console.log('Raw labourers data from report:', report.labourers);
      
      if (report.labourers) {
        if (typeof report.labourers === 'string') {
          try {
            const parsedData = JSON.parse(report.labourers);
            if (Array.isArray(parsedData)) {
              labourersData = parsedData;
            } else {
              console.warn('Parsed data is not a valid array:', parsedData);
            }
          } catch (parseError) {
            console.error('Error parsing labourers data string:', parseError);
          }
        } else if (Array.isArray(report.labourers)) {
          labourersData = report.labourers;
        }
      }
      
      console.log('Final labourersData after processing:', labourersData);

      const formattedDate = new Date(report.date).toLocaleDateString();

      const tableRows = labourersData.length > 0 ? labourersData.map(labourer => {
          const status = labourer.status ? labourer.status.charAt(0).toUpperCase() + labourer.status.slice(1) : 'Absent';
          let statusClass = '';
          if (status.toLowerCase() === 'present') {
              statusClass = 'status-present';
          } else if (status.toLowerCase() === 'absent') {
              statusClass = 'status-absent';
          } else if (status.toLowerCase() === 'late') {
              statusClass = 'status-late';
          }
          return `
          <tr>
              <td>${labourer?.id || 'N/A'}</td>
              <td>${labourer?.name || 'N/A'}</td>
              <td>${labourer?.designation || 'N/A'}</td>
              <td>${labourer?.vendor || 'N/A'}</td>
              <td>${labourer?.incharge || 'N/A'}</td>
              <td class="${statusClass}">${status}</td>
          </tr>
          `;
      }).join('') : `<tr><td colspan="6" style="text-align:center;">No data available for this report.</td></tr>`;
      
      const htmlContent = `
        <html>
        <head>
        <style>
            body {
              font-family: Arial, sans-serif;
              color: #333;
              padding: 20px;
            }
            h1 {
              text-align: center;
              color: #1e293b;
              font-size: 24px;
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
              border-radius: 8px;
              overflow: hidden;
            }
            th, td {
              padding: 12px 15px;
              text-align: left;
              border-bottom: 1px solid #ddd;
            }
            th {
              background-color: #f2f2f2;
              color: #1e293b;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            tbody tr:nth-child(even) {
              background-color: #f8f8f8;
            }
            .status-present {
              color: #22c55e;
              font-weight: bold;
            }
            .status-absent {
              color: #ef4444;
              font-weight: bold;
            }
            .status-late {
              color: #eab308;
              font-weight: bold;
            }
        </style>
        </head>
        <body>
        <h1>Labourer Report - ${formattedDate}</h1>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Designation</th>
                    <th>Vendor</th>
                    <th>Incharge</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
        </body>
        </html>
      `;
      console.log('HTML content for PDF:', htmlContent);
      
      const tempDirectory = RNFetchBlob.fs.dirs.CacheDir;
      const options = {
        html: htmlContent,
        fileName: `labourer_report_${formattedDate.replace(/\//g, '_')}`,
        directory: tempDirectory,
      };

      const dirExists = await RNFetchBlob.fs.exists(tempDirectory);
      if (!dirExists) {
        await RNFetchBlob.fs.mkdir(tempDirectory);
      }
      const file = await RNHTMLtoPDF.convert(options);
      const pdfPath = file.filePath;

      if (Platform.OS === 'android' && pdfPath) {
        const downloadPath = `${RNFetchBlob.fs.dirs.DownloadDir}/${options.fileName}.pdf`;
        
        await RNFetchBlob.fs.cp(pdfPath, downloadPath);

        RNFetchBlob.android.addCompleteDownload({
          title: `${options.fileName}.pdf`,
          description: 'Download complete',
          mime: 'application/pdf',
          path: downloadPath,
          showNotification: true,
        })
        .then(() => {
          Alert.alert('Success', `PDF has been saved to your downloads and a notification is displayed.`);
        })
        .catch((error) => {
          console.error('Error adding file to download manager:', error);
          Alert.alert('Error', 'Failed to add download notification.');
        });

        await RNFetchBlob.fs.unlink(pdfPath);

      } else if (Platform.OS === 'ios' && pdfPath) {
        FileViewer.open(pdfPath)
          .then(() => {
            Alert.alert('Success', 'PDF has been generated and is now open.');
          })
          .catch((error) => {
            console.error('Error opening file with FileViewer:', error);
            Alert.alert('Error', 'Failed to open the PDF file.');
          });
      }

    } catch (error) {
      console.error('An error occurred during PDF generation:', error);
      Alert.alert('Error', 'An unexpected error occurred during PDF generation.');
    }
  };
  
  useEffect(() => {
    fetchReports();
  }, []);

  if (isLoading) {
    return (
      <View style={[reportStyles.container, reportStyles.center]}>
        <ActivityIndicator size="large" color={TEXT_PRIMARY_COLOR} />
        <Text style={reportStyles.loadingText}>Loading reports...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[reportStyles.container, reportStyles.center]}>
        <Icon name="alert-circle-outline" size={48} color={DESTRUCTIVE_COLOR} />
        <Text style={reportStyles.errorText}>{error}</Text>
        <TouchableOpacity style={reportStyles.retryButton} onPress={fetchReports}>
          <Text style={reportStyles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={reportStyles.safeArea}>
      <ScrollView contentContainerStyle={reportStyles.scrollContainer}>
        <View style={reportStyles.header}>
          <Text style={reportStyles.headerTitle}>Attendance Reports</Text>
        </View>
        <View style={reportStyles.searchContainer}>
          <Icon name="magnify" size={20} color={TEXT_SECONDARY_COLOR} style={reportStyles.searchIcon} />
          <TextInput
            style={reportStyles.searchInput}
            placeholder="Search reports..."
            placeholderTextColor={TEXT_SECONDARY_COLOR}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <View style={reportStyles.reportsList}>
          {filteredReports.length > 0 ? (
            filteredReports.map((report, index) => (
              <ReportCard key={index} report={report} onGeneratePdf={generatePdf} />
            ))
          ) : (
            <View style={[reportStyles.container, reportStyles.center]}>
              <Icon name="information-outline" size={48} color={INFO_COLOR} />
              <Text style={reportStyles.infoText}>No matching reports found.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const reportStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BG_COLOR },
  scrollContainer: { padding: 16, paddingBottom: 80 },
  container: { flex: 1, backgroundColor: BG_COLOR },
  center: { justifyContent: 'center', alignItems: 'center' },
  header: { marginBottom: 20 },
  headerTitle: { fontSize: 12, fontWeight: 'bold', color: TEXT_PRIMARY_COLOR, textAlign: 'center' },
  reportsList: { gap: 12 },
  reportCard: { borderRadius: 8, overflow: 'hidden' },
  reportCardContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reportDetails: { flex: 1 },
  
  reportTitle: { fontSize: 12, fontWeight: 'bold', color: TEXT_PRIMARY_COLOR },
  reportDate: { fontSize: 11, color: TEXT_SECONDARY_COLOR, marginTop: 4 },
  generateButton: {
    backgroundColor: TEXT_PRIMARY_COLOR,
    padding: 12,
    borderRadius: 8,
  },
  loadingText: { marginTop: 10, fontSize: 16, color: TEXT_SECONDARY_COLOR },
  errorText: { marginTop: 10, fontSize: 16, color: DESTRUCTIVE_COLOR, textAlign: 'center' },
  infoText: { marginTop: 10, fontSize: 16, color: INFO_COLOR, textAlign: 'center' },
  retryButton: {
    marginTop: 20,
    backgroundColor: INFO_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: { color: 'white', fontWeight: 'bold' },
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

export default Reports;