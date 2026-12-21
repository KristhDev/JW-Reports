import { ReactNode, forwardRef, ForwardRefRenderFunction, useEffect, useImperativeHandle, useState } from 'react';
import { Image, Text, useWindowDimensions, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { Button } from '../Button';

/* Hooks */
import { useImage } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { FormImageProps, FormImageRef } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniIonicons = withUnistyles(Ionicons);

/**
 * Renders a form image component with the ability to select an image from the gallery or camera.
 *
 * @param {FormImageProps} props - The component props.
 * @param {string} props.defaultImage - The default image to display if no image is selected.
 * @param {boolean} props.disabled - Whether the component is disabled.
 * @param {StyleProp<ViewStyle>} props.imageStyle - The style to apply to the image.
 * @param {string} props.imageUrl - The URL of the image to display if no image is selected.
 * @param {string} props.label - The label to display above the image.
 * @param {StyleProp<TextStyle>} props.labelStyle - The style to apply to the label.
 * @param {Function} props.onSelectImage - The callback function to call when an image is selected.
 * @param {StyleProp<ViewStyle>} props.style - The style to apply to the component container.
 * @return {ReactNode} The rendered form image component.
 */
export const FormImageComponent: ForwardRefRenderFunction<FormImageRef, FormImageProps> = ({
    cameraButtonText,
    label,
    onSelectImage,
    defaultImage,
    disabled,
    galleryButtonText,
    imageStyle,
    imageUrl,
    labelStyle,
    showCameraButton,
    showGalleryButton,
    style,
}, ref): ReactNode => {
    const [ imageHeight, setImageHeight ] = useState<number>(0);
    const [ imageUri, setImageUri ] = useState<string>('https://local-image.com/images.jpg');

    const { width: windowWidth } = useWindowDimensions();

    const { image, clearImage, takeImageToGallery, takePhoto } = useImage();
    const { translate } = useTranslation();

    cameraButtonText = cameraButtonText || translate('forms.actions.camera');
    galleryButtonText = galleryButtonText || translate('forms.actions.gallery');

    useEffect(() => {
        onSelectImage(image);
    }, [ image ]);

    /**
     * Effect to set imageHeight and imageUri when the component is
     * mounted taking the default image or the return visit photo
     */
    useEffect(() => {
        if (!imageUrl) {
            const asset = Image.resolveAssetSource(defaultImage);
            if (!asset) return;
            const h = windowWidth / (asset.width ?? windowWidth) * (asset.height ?? 200);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageHeight(h);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageUri(asset.uri);
        }
        else {
            Image.getSize(imageUrl, (width, height) => {
                const h = windowWidth / width * height;
                setImageHeight(h);
                setImageUri(imageUrl);
            });
        }
    }, []);

    /**
     * Effect to set imageHeight and imageUri every time
     * image changes value
     */
    useEffect(() => {
        if (image?.path) {
            const h = windowWidth / (image?.width || windowWidth) * (image?.height || 200);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageHeight(h);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageUri(image.path);
        }
        else {
            const asset = Image.resolveAssetSource(defaultImage);
            if (!asset) return;
            const h = windowWidth / (asset.width ?? windowWidth) * (asset.height ?? 200);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageHeight(h);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setImageUri(asset.uri);
        }
    }, [ image ]);

    useImperativeHandle(ref, () => ({ clearImage }));

    return (
        <View style={[ themeStyles.formField, style ]}>
            <Text
                style={[ themeStyles.formLabel, labelStyle ]}
                testID="form-image-label"
            >
                { label }
            </Text>

            {/* Default image or returnVisit photo */}
            <Image
                resizeMode="contain"
                source={{ uri: imageUri }}
                style={[ styles.image(imageHeight), imageStyle ]}
                testID="form-image-image"
            />

            <View style={ styles.actions }>

                {/* Gallery button */}
                { (showGalleryButton) && (
                    <Button
                        containerStyle={{ minWidth: 0 }}
                        disabled={ disabled }
                        icon={
                            <UniIonicons
                                name="image-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.contentHeader,
                                    size: theme.fontSizes.icon
                                }) }
                            />
                        }
                        onPress={ takeImageToGallery }
                        style={{ flex: 1 }}
                        text={ galleryButtonText }
                    />
                ) }

                {/* Camera button */}
                { (showCameraButton) && (
                    <Button
                        containerStyle={{ minWidth: 0 }}
                        disabled={ disabled }
                        icon={
                            <UniIonicons
                                name="camera-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.contentHeader,
                                    size: theme.fontSizes.icon
                                }) }
                            />
                        }
                        onPress={ takePhoto }
                        style={{ flex: 1 }}
                        text={ cameraButtonText }
                    />
                ) }
            </View>
        </View>
    );
}

export const FormImage  = forwardRef(FormImageComponent);