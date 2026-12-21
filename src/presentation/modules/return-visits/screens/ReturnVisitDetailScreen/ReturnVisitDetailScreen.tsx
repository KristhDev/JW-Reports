import { ReactNode, useEffect, useState } from 'react';
import { Image, ScrollView, Text, View, useWindowDimensions } from 'react-native';

/* DI */
import { timeAdapter } from '@config/di';

// TODO: Remove this modal from the screen
/* Modals */
import { ReturnVisitModal } from '@return-visits/modals';

/* Components */
import { Link, Title } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '@return-visits/hooks'
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

/**
 * This screen is responsible for grouping the components to show
 * the detail of a return visit.
 *
 * @return {ReactNode} Return jsx element to render detail of return visit
 */
const ReturnVisitDetailScreen = (): ReactNode => {
    const [ imageHeight, setImageHeight ] = useState<number>(0);
    const [ showModal, setShowModal ] = useState<boolean>(false);
    const { width: windowWidth } = useWindowDimensions();


    const { selectedReturnVisit } = useReturnVisits();
    const { translate } = useTranslation();

    const nextVisit = timeAdapter.format(selectedReturnVisit.nextVisit, timeAdapter.formats.LOCALE_LONG_DATE);

    const aboutLabel = translate('screens.returnVisits.labels.about', {
        person: selectedReturnVisit.personName
    });

    const photoPlaceholder = translate('screens.returnVisits.photoPlaceholder', {
        person: selectedReturnVisit.personName
    });

    const alreadyVisited = translate('screens.returnVisits.questions.alreadyVisited', {
        person: selectedReturnVisit.personName
    });

    /**
     * Effect to set imageHeight when changing the selectedReturnVisit.photo
     */
    useEffect(() => {
        if (selectedReturnVisit.photo) {
            Image.getSize(selectedReturnVisit.photo, (width, height) => {
                const h = windowWidth / width * height;
                setImageHeight(h);
            });
        }
    }, [ selectedReturnVisit.photo ]);

    return (
        <>
            <ScrollView
                contentContainerStyle={ themeStyles.scrollView }
                style={{ flex: 1 }}
            >

                {/* Title of detail */}
                <Title
                    containerStyle={[ themeStyles.titleContainer, themeStyles.titleContainerCompact ]}
                    text={ selectedReturnVisit.personName.toUpperCase() }
                    textStyle={ themeStyles.detailScreenTitle }
                />

                {/* ReturnVisit status */}
                { (!selectedReturnVisit.done) ? (
                    <View style={ themeStyles.detailSection }>
                        <View style={{ flexDirection: 'row' }}>
                            <Text style={[ themeStyles.detailSubTitle, themeStyles.detailSubTitleFlush ]}>
                                { translate('screens.returnVisits.labels.nextVisit') }
                            </Text>

                            <Text
                                style={ themeStyles.detailText }
                                testID="return-visit-detail-next-visit"
                            >
                                { ` ${ nextVisit }` }
                            </Text >
                        </View>

                        <Link
                            onPress={ () => setShowModal(true) }
                            textStyle={ themeStyles.sectionTextSize }
                        >
                            { alreadyVisited }
                        </Link>
                    </View>
                ) : (
                    <View
                        style={[ themeStyles.detailSection, styles.returnVisitAgainSection ]}
                        testID="return-visit-detail-return-visit-again-section"
                    >
                        <Text style={ themeStyles.detailText }>
                            { translate('screens.returnVisits.labels.returnVisitDone') }
                        </Text>

                        <Link
                            onPress={ () => setShowModal(true) }
                            textStyle={ themeStyles.sectionTextSize }
                        >
                            { translate('screens.returnVisits.questions.visitAgain') }
                        </Link>
                    </View>
                ) }

                {/* About section of returnVisit */}
                <View style={ themeStyles.detailSection }>
                    <Text
                        style={ themeStyles.detailSubTitle }
                        testID="return-visit-detail-about-subtitle"
                    >
                        { aboutLabel }
                    </Text>

                    <Text
                        style={ themeStyles.detailText }
                        testID="return-visit-detail-about-text"
                    >
                        { selectedReturnVisit.about }
                    </Text>
                </View>

                {/* Address section of returnVisit */}
                <View style={ themeStyles.detailSection }>
                    <Text style={ themeStyles.detailSubTitle }>
                        { translate('screens.returnVisits.labels.address') }
                    </Text>

                    <Text
                        style={ themeStyles.detailText }
                        testID="return-visit-detail-address-text"
                    >
                        { selectedReturnVisit.address }
                    </Text>
                </View>

                {/* Photo section of returnVisit */}
                { (selectedReturnVisit.photo) && (
                    <View style={ themeStyles.detailSection }>
                        <Text style={ themeStyles.detailSubTitle }>
                            { translate('screens.returnVisits.labels.photo') }
                        </Text>

                        <Image
                            style={{ height: imageHeight, width: '100%' }}
                            source={{ uri: selectedReturnVisit.photo }}
                            testID="return-visit-detail-photo-image"
                        />

                        <Text
                            style={ styles.imageText }
                            testID="return-visit-detail-photo-text"
                        >
                            { photoPlaceholder }
                        </Text>
                    </View>
                ) }

                {/* Date create returnVisit */}
                <View style={ themeStyles.createdAtContainer }>
                    <Text
                        style={ themeStyles.createdAtText }
                        testID="return-visit-detail-created-date"
                    >
                        { timeAdapter.format(selectedReturnVisit.createdAt, timeAdapter.formats.LOCALE_SHORT_DATE) }
                    </Text>
                </View>
            </ScrollView>

            <ReturnVisitModal
                isOpen={ showModal }
                onClose={ () => setShowModal(false) }
            />
        </>
    );
}

export default ReturnVisitDetailScreen;