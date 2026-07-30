import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, StatusBar, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text, IconButton } from 'react-native-paper';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { addShoe, updateShoe, deleteShoe } from '../../redux/slices/ShoesSlice';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import FormInput from '../../components/TextInput';
import Button from '../../components/Button';
import { validateShoeForm, ShoeFormErrors } from '../../utils/Validations';
import { AVAILABLE_SIZES, getShoeImageSource } from '../../utils/constants';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AdminStackParamList } from '../../navigators/Types';
import { Feather } from '@expo/vector-icons';
import { useToast } from '../../components/Common/Toast';

type Props = NativeStackScreenProps<AdminStackParamList, 'AddEditShoe'>;

export const AddEditShoe: React.FC<Props> = ({ route, navigation }) => {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const shoeId = route.params?.shoeId;
  const existingShoe = useAppSelector(state =>
    state.shoes.items.find(item => item.id === shoeId)
  );

  const isEditMode = !!shoeId;

  const { showToast } = useToast();


  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('0');
  const [description, setDescription] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<ShoeFormErrors>({});

  useEffect(() => {
    if (isEditMode && existingShoe) {
      setBrand(existingShoe.brand);
      setModel(existingShoe.model);
      setPrice(existingShoe.price.toString());
      setStock(existingShoe.stock.toString());
      setSelectedSizes(existingShoe.sizes);
      setImageUri(existingShoe.imageUri);
      setDescription(existingShoe.description || '');
    }
  }, [isEditMode, existingShoe]);


  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      showToast({
        title: 'Permission Denied',
        message: 'Please grant gallery permissions to select an image.',
        type: 'warning',
      });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const toggleSize = (size: number) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size].sort((a, b) => a - b));
    }
  };

  const handleSave = () => {
    if (isEditMode && existingShoe) {
      const hasChanges =
        brand.trim() !== existingShoe.brand ||
        model.trim() !== existingShoe.model ||
        description.trim() !== (existingShoe.description || '') ||
        parseFloat(price) !== existingShoe.price ||
        (parseInt(stock, 10) || 0) !== existingShoe.stock ||
        JSON.stringify(selectedSizes.slice().sort()) !== JSON.stringify(existingShoe.sizes.slice().sort()) ||
        imageUri !== existingShoe.imageUri;

      if (!hasChanges) {
        showToast({
          title: 'Updates Info',
          message: 'No changes made to update.',
          type: 'info',
        });
        return;
      }
    }

    const formValues = {
      brand,
      model,
      price,
      stock: stock.toString(),
      sizes: selectedSizes,
    };

    const validationErrors = validateShoeForm(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      brand: brand.trim(),
      model: model.trim(),
      price: parseFloat(price),
      stock: parseInt(stock, 10) || 0,
      sizes: selectedSizes,
      imageUri,
      description: description.trim(),
    };

    if (isEditMode && existingShoe) {
      dispatch(
        updateShoe({
          ...payload,
          id: existingShoe.id,
        })
      );
      showToast({
        title: 'Success!',
        message: 'Shoe updated successfully.',
        type: 'success',
      });
    } else {
      dispatch(addShoe(payload));
      showToast({
        title: 'Success!',
        message: 'Shoe added to inventory successfully.',
        type: 'success',
      });
    }
    navigation.goBack();
  };

  const handleDelete = () => {
    if (!shoeId) return;

    Alert.alert(
      'Delete Shoe',
      'Are you sure you want to remove this shoe from inventory?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteShoe(shoeId));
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
        <Text style={styles.headerTitle}>{isEditMode ? 'Edit Shoe' : 'Add New Shoe'}</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={handleSave} style={styles.headerIconBtn}>
          <Feather name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>


        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePickImage}
          style={styles.imagePickerCard}
        >
          {imageUri ? (
            <Image source={getShoeImageSource(imageUri)} style={styles.shoeImageLarge} contentFit="contain" transition={200} />
          ) : (
            <View style={styles.imagePickerInner}>
              <Feather name="camera" size={28} color="#475569" style={styles.cameraIcon} />
              <Text style={styles.placeholderText}>Tap to add image</Text>
            </View>
          )}
        </TouchableOpacity>


        <Text style={styles.fieldLabel}>Brand</Text>
        <TextInput
          style={[styles.textInput, errors.brand && styles.inputError]}
          placeholder="Enter brand"
          placeholderTextColor="#94A3B8"
          value={brand}
          onChangeText={text => {
            setBrand(text);
            setErrors(prev => ({ ...prev, brand: undefined }));
          }}
        />
        {errors.brand ? <Text style={styles.fieldErrorText}>{errors.brand}</Text> : null}

        <Text style={styles.fieldLabel}>Model Name</Text>
        <TextInput
          style={[styles.textInput, errors.model && styles.inputError]}
          placeholder="Enter model name"
          placeholderTextColor="#94A3B8"
          value={model}
          onChangeText={text => {
            setModel(text);
            setErrors(prev => ({ ...prev, model: undefined }));
          }}
        />
        {errors.model ? <Text style={styles.fieldErrorText}>{errors.model}</Text> : null}

        <Text style={styles.fieldLabel}>Description</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          placeholder="Enter shoe description"
          placeholderTextColor="#94A3B8"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />

        <Text style={styles.fieldLabel}>Price</Text>
        <TextInput
          style={[styles.textInput, errors.price && styles.inputError]}
          placeholder="Enter price (₹)"
          placeholderTextColor="#94A3B8"
          value={price}
          onChangeText={text => {
            setPrice(text);
            setErrors(prev => ({ ...prev, price: undefined }));
          }}
          keyboardType="numeric"
        />
        {errors.price ? <Text style={styles.fieldErrorText}>{errors.price}</Text> : null}

        <Text style={styles.fieldLabel}>Stock</Text>
        <TextInput
          style={[styles.textInput, errors.stock && styles.inputError]}
          placeholder="Enter stock quantity"
          placeholderTextColor="#94A3B8"
          value={stock}
          onChangeText={text => {
            setStock(text);
            setErrors(prev => ({ ...prev, stock: undefined }));
          }}
          keyboardType="numeric"
        />
        {errors.stock ? <Text style={styles.fieldErrorText}>{errors.stock}</Text> : null}

        <Text style={styles.fieldLabel}>Available Sizes</Text>
        <View style={styles.sizesContainer}>
          {[6, 7, 8, 9, 10, 11, 12].map(size => {
            const isSelected = selectedSizes.includes(size);
            return (
              <TouchableOpacity
                key={size}
                activeOpacity={0.85}
                onPress={() => toggleSize(size)}
                style={[
                  styles.sizePill,
                  isSelected && styles.sizePillActive,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    isSelected && styles.sizeTextActive,
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {errors.sizes ? <Text style={styles.fieldErrorText}>{errors.sizes}</Text> : null}


        <View style={styles.actionsContainer}>
          {isEditMode ? (
            <View style={styles.editRow}>
              <Button
                title="Delete Shoe"
                onPress={handleDelete}
                variant="danger"
                style={styles.deleteBtn}
              />
              <Button
                title="Update Shoe"
                onPress={handleSave}
                variant="primary"
                style={styles.updateBtn}
              />
            </View>
          ) : (
            <Button
              title="Save Shoe"
              onPress={handleSave}
              variant="primary"
              style={styles.saveBtn}
            />
          )}
        </View>
      </ScrollView>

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
  imagePickerCard: {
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
  },
  imagePickerInner: {
    width: 140,
    height: 110,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  shoeImageLarge: {
    width: '90%',
    height: '90%',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: spacing.md,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: spacing.lg,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  textInput: {
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    fontSize: 14,
    color: '#0F172A',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
    paddingVertical: spacing.sm,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  fieldErrorText: {
    fontSize: 11,
    color: '#EF4444',
    marginTop: 4,
    marginBottom: spacing.xs,
  },
  stockStepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  stepperButton: {
    width: 44,
    height: 40,
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  stockValueContainer: {
    width: 60,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stockValueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  sizesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  sizePill: {
    width: 42,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizePillActive: {
    backgroundColor: '#F3E8FF',
    borderColor: colors.primary,
    borderWidth: 2,
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  sizeTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  actionsContainer: {
    marginTop: spacing.sm,
  },
  saveBtn: {
    width: '100%',
  },
  editRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  deleteBtn: {
    flex: 0.46,
  },
  updateBtn: {
    flex: 0.5,
  },
});

export default AddEditShoe;
