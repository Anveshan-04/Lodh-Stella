
// BossDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Platform, UIManager, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Svg, { Circle, G } from 'react-native-svg';
import axios from 'axios';
import moment from 'moment';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

// Create an animated SVG circle component
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// --- API Configuration ---
// const API_BASE_URL = 'http://192.168.0.135:3000'; // REPLACE with your server's IP address
const API_BASE_URL = "https://lodha-backend-service-827873548238.asia-south1.run.app";
// const API_BASE_URL = 'http://localhost:3000';


// --- UI Color and Styling Constants ---
const PRIMARY_COLOR = '#f59e0b';
const TEXT_PRIMARY_COLOR = '#1e293b'; // slate-800
const TEXT_SECONDARY_COLOR = '#6b7280'; // gray-500
const BORDER_COLOR = '#e2e8f0'; // slate-200
const BG_COLOR = '#f8fafc'; // slate-50
const CARD_BG_COLOR = '#ffffff'; // white
const SUCCESS_COLOR = '#22c55e'; // green-500
const DESTRUCTIVE_COLOR = '#efab44ff'; // red-500
const INFO_COLOR = '#3b82f6'; // blue-500
const WARNING_COLOR = '#e09108ff'; // amber-500

// Reusable components (You might have these in a shared components folder)
const Card = ({ children, style }) => (
  <View style={[bossDashboardStyles.card, style]}>
    {children}
  </View>
);

const CardHeader = ({ children, style }) => (
  <View style={[bossDashboardStyles.cardHeader, style]}>
    {children}
  </View>
);

const CardTitle = ({ children, style }) => (
  <Text style={[bossDashboardStyles.cardTitle, style]}>
    {children}
  </Text>
);

const CardContent = ({ children, style }) => (
  <View style={[bossDashboardStyles.cardContent, style]}>
    {children}
  </View>
);

// MetricCard component
const MetricCard = ({ title, value, icon, variant = 'default' }) => {
    let iconColor = bossDashboardStyles.iconPrimary.color;
    let backgroundColor = BORDER_COLOR;
    let textColor = TEXT_PRIMARY_COLOR;

    switch (variant) {
        case 'success':
            backgroundColor = SUCCESS_COLOR;
            iconColor = CARD_BG_COLOR;
            textColor = CARD_BG_COLOR;
            break;
        case 'destructive':
            backgroundColor = DESTRUCTIVE_COLOR;
            iconColor = CARD_BG_COLOR;
            textColor = CARD_BG_COLOR;
            break;
        case 'info':
            backgroundColor = INFO_COLOR;
            iconColor = CARD_BG_COLOR;
            textColor = CARD_BG_COLOR;
            break;
        case 'warning':
            backgroundColor = WARNING_COLOR;
            iconColor = CARD_BG_COLOR;
            textColor = CARD_BG_COLOR;
            break;
    }


    return (
        <Card style={[bossDashboardStyles.metricCard, { backgroundColor }]}>
            <Icon name={icon} size={24} color={iconColor} style={bossDashboardStyles.metricIcon} />
            <Text style={[bossDashboardStyles.metricValue, { color: textColor }]}>{value}</Text>
            <Text style={[bossDashboardStyles.metricTitle, { color: textColor }]}>{title}</Text>
        </Card>
    );
};


// New Attendance Pie Chart Component with transition effect
const AttendancePieChart = ({ present, absent, total }) => {
  const size = 150;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Ref to hold the animated value
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Use a useEffect hook to start the animation when the component mounts
  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 1500, // Animation duration in milliseconds
      useNativeDriver: false,
    }).start();
  }, [animatedValue]);

  if (total === 0) {
    return (
      <View style={bossDashboardStyles.chartContainer}>
        <Text style={bossDashboardStyles.noDataText}>No workers to display attendance data.</Text>
      </View>
    );
  }

  const presentPercentage = (present / total) * 100;
  const absentPercentage = (absent / total) * 100;

  // Interpolate the animated value to create the "drawing" effect for each slice
  const presentStrokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, circumference - (presentPercentage / 100) * circumference],
  });

  const absentStrokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, circumference - (absentPercentage / 100) * circumference],
  });

  return (
    <View style={bossDashboardStyles.chartContainer}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${size/2}, ${size/2}`}>
          {/* Background circle */}
          <Circle
            stroke={BORDER_COLOR}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {/* Present slice - now animated */}
          <AnimatedCircle
            stroke={SUCCESS_COLOR}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={presentStrokeDashoffset}
            strokeLinecap="round"
          />

          {/* Absent slice - now animated */}
          <AnimatedCircle
            stroke={DESTRUCTIVE_COLOR}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={absentStrokeDashoffset}
            strokeLinecap="round"
            rotation={`${(presentPercentage / 100) * 360}`}
            origin={`${size/2}, ${size/2}`}
          />
        </G>
      </Svg>
      <View style={bossDashboardStyles.legendContainer}>
        <View style={bossDashboardStyles.legendItem}>
          <View style={[bossDashboardStyles.legendColor, { backgroundColor: SUCCESS_COLOR }]} />
          <Text style={bossDashboardStyles.legendText}>Present ({presentPercentage.toFixed(0)}%)</Text>
        </View>
        <View style={bossDashboardStyles.legendItem}>
          <View style={[bossDashboardStyles.legendColor, { backgroundColor: DESTRUCTIVE_COLOR }]} />
          <Text style={bossDashboardStyles.legendText}>Absent ({absentPercentage.toFixed(0)}%)</Text>
        </View>
      </View>
    </View>
  );
};


export const BossDashboard = ({ onViewRoomAttendance }) => {
  const [metrics, setMetrics] = useState({ presentWorkers: 0, absentWorkers: 0 });
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(moment().format('MMMM Do YYYY'));
    fetchAttendanceData();
  }, []);

  const fetchAttendanceData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/attendance`);
      const { presentWorkers, absentWorkers } = response.data.metrics;
      setMetrics({ presentWorkers, absentWorkers, totalWorkers: presentWorkers + absentWorkers });
    } catch (error) {
      console.error('Error fetching data from API:', error);
      Alert.alert('Error', 'Could not fetch attendance data from the server.');
    }
  };


  const { presentWorkers, absentWorkers, totalWorkers } = metrics;

  return (
    <ScrollView contentContainerStyle={bossDashboardStyles.container}>
      <View style={bossDashboardStyles.header}>
        <Text style={bossDashboardStyles.title}>{currentDate}</Text>
      </View>

      <View style={bossDashboardStyles.metricsGrid}>
        <MetricCard title="Present" value={presentWorkers} icon="check-circle" variant="success" />
        <MetricCard title="Absent" value={absentWorkers} icon="close-circle" variant="destructive" />
      </View>

      <Card style={bossDashboardStyles.sectionCard}>
        <CardHeader>
            <CardTitle>Attendance Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
            <AttendancePieChart
                present={presentWorkers}
                absent={absentWorkers}
                total={totalWorkers}
            />
        </CardContent>
      </Card>

    </ScrollView>
  );
};

const bossDashboardStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: BG_COLOR,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 12,
    // fontWeight: 'bold',
    color: TEXT_PRIMARY_COLOR,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricCard: {
    width: '48%',
    marginBottom: 16,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CARD_BG_COLOR,
  },
  metricIcon: {
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 12,
    color: TEXT_SECONDARY_COLOR,
    fontWeight: '500',
    marginBottom: 4,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: TEXT_PRIMARY_COLOR,
    textAlign: 'center',
  },
  sectionCard: {
    marginBottom: 20,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  legendContainer: {
    marginLeft: 20,
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: TEXT_PRIMARY_COLOR,
  },
  // --- Common Styles ---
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
    fontSize: 12,
    fontWeight: '600',
    color: TEXT_PRIMARY_COLOR,
  },
  cardContent: {
    padding: 16,
  },
  iconPrimary: {
    color: TEXT_PRIMARY_COLOR,
  },
});

