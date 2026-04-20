import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Edit, Trash2, Mail, Phone, Book, Calendar } from 'lucide-react-native';
import { theme } from '../styles/theme';
import { useStudents } from '../hooks/useStudents';

const StudentDetail = ({ navigation, route }) => {
  const { student } = route.params;
  const { deleteStudent } = useStudents();

  const handleDelete = () => {
    Alert.alert(
      'Delete Student',
      `Are you sure you want to delete ${student.first_name} ${student.last_name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await deleteStudent(student.id);
            if (error) {
              Alert.alert('Error', error);
            } else {
              navigation.goBack();
            }
          },
        },
      ]
    );
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <View style={styles.detailItem}>
      <View style={styles.iconCircle}>
        <Icon color={theme.colors.primary} size={20} />
      </View>
      <View style={styles.detailTextContainer}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value || 'Not provided'}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft color={theme.colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Student Profile</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddEditStudent', { student })}>
          <Edit color={theme.colors.primary} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.largeAvatar}>
            <Text style={styles.avatarText}>
              {student.first_name[0]}{student.last_name[0]}
            </Text>
          </View>
          <Text style={styles.studentName}>{student.first_name} {student.last_name}</Text>
          <Text style={styles.studentCourseHeader}>{student.course || 'Unassigned'}</Text>
        </View>

        <View style={styles.detailsSection}>
          <DetailItem icon={Mail} label="Email Address" value={student.email} />
          <DetailItem icon={Phone} label="Phone Number" value={student.phone} />
          <DetailItem icon={Book} label="Course / Major" value={student.course} />
          <DetailItem icon={Calendar} label="Enrolled Date" value={new Date(student.created_at).toLocaleDateString()} />
        </View>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Trash2 color={theme.colors.error} size={20} style={{ marginRight: 8 }} />
          <Text style={styles.deleteButtonText}>Delete Student</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontFamily: theme.fonts.bold,
  },
  content: {
    padding: theme.spacing.md,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    paddingVertical: theme.spacing.lg,
  },
  largeAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    borderWidth: 2,
    borderColor: theme.colors.primary + '40',
  },
  avatarText: {
    color: theme.colors.primary,
    fontSize: 36,
    fontFamily: theme.fonts.bold,
  },
  studentName: {
    color: theme.colors.text,
    fontSize: 24,
    fontFamily: theme.fonts.bold,
  },
  studentCourseHeader: {
    color: theme.colors.secondary,
    fontSize: 16,
    fontFamily: theme.fonts.medium,
    marginTop: 4,
  },
  detailsSection: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontFamily: theme.fonts.regular,
  },
  detailValue: {
    color: theme.colors.text,
    fontSize: 16,
    fontFamily: theme.fonts.medium,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.error + '40',
  },
  deleteButtonText: {
    color: theme.colors.error,
    fontSize: 16,
    fontFamily: theme.fonts.bold,
  },
});

export default StudentDetail;
