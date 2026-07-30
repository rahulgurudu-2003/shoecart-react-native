import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text } from 'react-native-paper';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { deleteShoe } from '../../redux/slices/ShoesSlice';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { formatCurrency } from '../../utils/formatters';
import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigators/Types';
import { getShoeImageSource } from '../../utils/constants';
import { useToast } from '../../components/Common/Toast';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminShoeDetails'>;

export const AdminShoeDetails: React.FC<Props> = ({ route, navigation }) => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();
  const { shoeId } = route.params;
  const shoe = useAppSelector(state =>
    state.shoes.items.find(item => item.id === shoeId)
  );

  const [isModalVisible, setIsModalVisible] = React.useState(false);

  if (!shoe) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Shoe not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Shoe',
      'Are you sure you want to remove this shoe from inventory?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteShoe(shoe.id));
            showToast({
              title: 'Item Removed',
              message: 'Shoe has been removed from inventory.',
              type: 'info',
            });
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />


      <View style={[styles.header, { paddingTop: insets.top + 12, paddingBottom: 12 }]}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.goBack()} style={styles.headerIconBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shoe Details</Text>
        <View style={styles.headerIconBtn} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>

        {shoe.imageUri ? (
          (() => {
            const isRemoteOrCustom = shoe.imageUri && (
              shoe.imageUri.startsWith('http') ||
              shoe.imageUri.startsWith('file://') ||
              shoe.imageUri.startsWith('content://') ||
              shoe.imageUri.startsWith('data:')
            );
            const contentFitMode = isRemoteOrCustom ? 'cover' : 'contain';
            return (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setIsModalVisible(true)}
                style={styles.imageCard}
              >
                <Image
                  source={getShoeImageSource(shoe.imageUri)}
                  style={[styles.shoeImage, isRemoteOrCustom && { borderRadius: 16 }]}
                  contentFit={contentFitMode}
                  transition={200}
                />
                <View style={styles.zoomIconOverlay}>
                  <Feather name="maximize-2" size={16} color="#475569" />
                </View>
              </TouchableOpacity>
            );
          })()
        ) : null}


        <View style={styles.detailsCard}>
          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Brand</Text>
            <Text style={styles.detailValue}>{shoe.brand}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Model</Text>
            <Text style={styles.detailValue}>{shoe.model}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Price</Text>
            <Text style={styles.detailValue}>{formatCurrency(shoe.price)}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Sizes</Text>
            <Text style={styles.detailValue}>
              {shoe.sizes && shoe.sizes.length > 0 ? shoe.sizes.join(', ') : 'None'}
            </Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Stock</Text>
            <Text style={styles.detailValue}>{shoe.stock}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailSection}>
            <Text style={styles.detailLabel}>Description</Text>
            <Text style={styles.detailValue}>
              {shoe.description || `The ${shoe.brand} ${shoe.model} delivers all-day comfort and athletic styling with its lightweight cushioning support, soft materials, and durable design.`}
            </Text>
          </View>
        </View>


        <View style={styles.actionsContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('AddEditShoe', { shoeId: shoe.id })}
            style={styles.editBtn}
          >
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleDelete}
            style={styles.deleteBtn}
          >
            <Text style={styles.deleteBtnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>


      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalBackdrop}
          onPress={() => setIsModalVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={styles.modalInnerContent}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.modalCloseBtn}
              onPress={() => setIsModalVisible(false)}
            >
              <Feather name="x" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            {shoe.imageUri && (
              <Image
                source={getShoeImageSource(shoe.imageUri)}
                style={styles.modalImage}
                contentFit="contain"
                transition={200}
              />
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  imageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    height: 180,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: spacing.md,
    position: 'relative',
  },
  shoeImage: {
    width: '90%',
    height: '90%',
  },
  zoomIconOverlay: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: '#F1F5F9',
    padding: 6,
    borderRadius: 8,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: spacing.lg,
  },
  detailSection: {
    paddingVertical: spacing.md,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  editBtn: {
    flex: 0.48,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  deleteBtn: {
    flex: 0.48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnText: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: spacing.xl,
  },
  errorText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#64748B',
    marginBottom: spacing.md,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalInnerContent: {
    width: '90%',
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: 280,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  modalCloseBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
});

export default AdminShoeDetails;
