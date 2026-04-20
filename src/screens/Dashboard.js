import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, BookOpen, GraduationCap, PlusCircle, ArrowRight } from 'lucide-react-native';
import { theme } from '../styles/theme';
import { useStudents } from '../hooks/useStudents';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const Dashboard = ({ navigation }) => {
  const { students, loading } = useStudents();

  const metrics = [
    {
      title: 'Total Students',
      value: students.length,
      icon: Users,
      color: theme.colors.primary,
    },
    {
      title: 'Active Courses',
      value: [...new Set(students.map((s) => s.course))].length,
      icon: BookOpen,
      color: theme.colors.secondary,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.titleText}>Student Manager</Text>
          </View>
          <GraduationCap color={theme.colors.primary} size={32} />
        </View>

        <View style={styles.metricsContainer}>
          {metrics.map((item, index) => (
            <View key={index} style={[styles.metricCard, { borderColor: item.color + '40' }]}>
              <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                <item.icon color={item.color} size={24} />
              </View>
              <Text style={styles.metricValue}>{loading ? '...' : item.value}</Text>
              <Text style={styles.metricTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>

        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('AddEditStudent')}
          >
            <PlusCircle color={theme.colors.secondary} size={28} />
            <Text style={styles.actionText}>Add Student</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('StudentList')}
          >
            <Users color={theme.colors.primary} size={28} />
            <Text style={styles.actionText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Students</Text>
          <TouchableOpacity onPress={() => navigation.navigate('StudentList')}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {students.slice(0, 3).map((student) => (
          <TouchableOpacity
            key={student.id}
            style={styles.studentItem}
            onPress={() => navigation.navigate('StudentDetail', { student })}
          >
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {student.first_name[0]}{student.last_name[0]}
              </Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{student.first_name} {student.last_name}</Text>
              <Text style={styles.studentCourse}>{student.course || 'No course assigned'}</Text>
            </View>
            <ArrowRight color={theme.colors.textSecondary} size={20} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  welcomeText: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    fontFamily: theme.fonts.regular,
  },
  titleText: {
    color: theme.colors.text,
    fontSize: 28,
    fontFamily: theme.fonts.bold,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  metricCard: {
    width: (width - theme.spacing.md * 3) / 2,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    borderWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  metricValue: {
    color: theme.colors.text,
    fontSize: 24,
    fontFamily: theme.fonts.bold,
  },
  metricTitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontFamily: theme.fonts.regular,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontFamily: theme.fonts.bold,
  },
  viewAllText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontFamily: theme.fonts.medium,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  actionCard: {
    width: (width - theme.spacing.md * 3) / 2,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.roundness,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  actionText: {
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
    fontSize: 16,
    fontFamily: theme.fonts.medium,
  },
  studentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.roundness,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    color: theme.colors.primary,
    fontSize: 18,
    fontFamily: theme.fonts.bold,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    color: theme.colors.text,
    fontSize: 16,
    fontFamily: theme.fonts.medium,
  },
  studentCourse: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontFamily: theme.fonts.regular,
  },
});

export default Dashboard;
