import { ReactNode } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { Button, Title } from '@ui/components';

/* Hooks */
import { useExportData } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

/**
 * Screen to export app data.
 *
 * @returns {ReactNode} - An jsx element to render the screen.
 */
const ExportDataScreen = (): ReactNode => {
    const {
        exportAllData,
        exportCourses,
        exportPreachings,
        exportReturnVisits,
        isCoursesExporting,
        isDataExporting,
        isPreachingsExporting,
        isReturnVisitsExporting
    } = useExportData();

    const { translate } = useTranslation();

    const title = translate('screens.ui.titles.exportData');

    return (
        <View style={ themeStyles.screenContainer }>
            <Title
                text={ title }
                textStyle={ themeStyles.screenTitleMd }
            />

            <Text style={[ themeStyles.detailText, { width: '100%' } ]}>
                { translate('screens.ui.descriptions.exportData') }
            </Text>

            <View style={ styles.buttonsContainer }>
                <Button
                    disabled={ isDataExporting || isCoursesExporting || isPreachingsExporting || isReturnVisitsExporting }
                    icon={ (isPreachingsExporting && !isDataExporting) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ exportPreachings }
                    text={ translate('screens.preaching.actions.exportPreaching') }
                />

                <Button
                    disabled={ isDataExporting || isCoursesExporting || isPreachingsExporting || isReturnVisitsExporting }
                    icon={ (isReturnVisitsExporting && !isDataExporting) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ exportReturnVisits }
                    text={ translate('screens.returnVisits.actions.exportReturnVisits') }
                />

                <Button
                    disabled={ isDataExporting || isCoursesExporting || isPreachingsExporting || isReturnVisitsExporting }
                    icon={ (isCoursesExporting && !isDataExporting) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ exportCourses }
                    text={ translate('screens.courses.actions.exportCourses') }
                />

                <Button
                    disabled={ isDataExporting || isCoursesExporting || isPreachingsExporting || isReturnVisitsExporting }
                    icon={ (isDataExporting) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ exportAllData }
                    text={ translate('screens.ui.actions.exportAll') }
                />
            </View>
        </View>
    );
}

export default ExportDataScreen;