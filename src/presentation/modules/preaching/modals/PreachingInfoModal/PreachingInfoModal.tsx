import { ReactNode, FC } from 'react';
import { Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* DI */
import { timeAdapter, messagesService, preachingReportService } from '@config/di';

/* Entities */
import { PreachingEntity } from '@domain/entities';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { Button } from '@ui/components';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { usePreaching } from '../../hooks';
import { useTranslation } from '@ui/hooks';

import { ModalProps } from '@ui/interfaces';

/* Styles */
import { styles } from './styles';
import { themeStyles } from '@theme/styles';

const UniButton = withUnistyles(Button);

/**
 * Generates a preaching information modal component.
 *
 * @param {ModalProps} isOpen - Whether the modal is open or not.
 * @param {() => void} onClose - Function to close the modal.
 * @return {ReactNode} - The preaching information modal component.
 */
const PreachingInfoModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const preachingMessages = messagesService.preachingMessages;

    const { user } = useAuth();
    const { preachings } = usePreaching();
    const { translate } = useTranslation();

    const preachingsOfWeek = timeAdapter.getArrayValuesOfWeek<PreachingEntity>(preachings);

    const hoursRequirementByWeek = preachingReportService.getHoursRequirementByWeek(user.hoursRequirement);
    const hoursDoneByWeek = preachingReportService.getHoursDoneByWeek(preachingsOfWeek);

    const { isNegative: isNegativeHWR, remainingHoursOfWeeklyRequirement } = preachingReportService.getRemainingHoursOfWeeklyRequirement(hoursRequirementByWeek, hoursDoneByWeek);
    const { isNegative: isNegativeHR, reamainingOfHoursRequirement } = preachingReportService.getReamainingOfHoursRequirement(preachings, user.hoursRequirement);

    return (
        <Modal isOpen={ isOpen }>
            <View style={ themeStyles.modalContainer }>
                <Text style={ styles.modalTitle }>
                    { translate('modals.preaching.titles.preachingInfo') }
                </Text>

                <View style={ styles.modalSection }>
                    <Text style={styles.sectionLabel}>
                        { translate('modals.preaching.subTitles.hoursAproxPerWeek') }
                    </Text>

                    <Text style={styles.sectionValue}>
                        { hoursRequirementByWeek }
                    </Text>
                </View>

                <View style={ styles.modalSection }>
                    <Text style={styles.sectionLabel}>
                        { translate('modals.preaching.subTitles.completedHours') }
                    </Text>

                    <Text style={styles.sectionValue}>
                        { hoursDoneByWeek }
                    </Text>
                </View>

                <View style={ styles.modalSection }>
                    <Text style={styles.sectionLabel}>
                        { translate('modals.preaching.subTitles.hoursMissingPerWeek') }
                    </Text>

                    <Text style={styles.sectionValue}>
                        { (remainingHoursOfWeeklyRequirement === '0:00' || isNegativeHWR)
                            ? preachingMessages.WEEKLY_HOURS_REQUIRED_DONE
                            : remainingHoursOfWeeklyRequirement
                        }
                    </Text>
                </View>

                { (isNegativeHWR) && (
                    <View style={ styles.modalSection }>
                        <Text style={styles.sectionLabel}>
                            { translate('modals.preaching.subTitles.overtimeWorkThisWeek') }
                        </Text>

                        <Text style={styles.sectionValue}>
                            { remainingHoursOfWeeklyRequirement }
                        </Text>
                    </View>
                ) }

                <View style={ styles.modalSection }>
                    <Text style={styles.sectionLabel}>
                        { translate('modals.preaching.subTitles.hoursMissingPerMonth') }
                    </Text>

                    <Text style={styles.sectionValue}>
                        { (reamainingOfHoursRequirement === '0:00' || isNegativeHR)
                            ? preachingMessages.MONTHLY_HOURS_REQUIRED_DONE
                            : reamainingOfHoursRequirement
                        }
                    </Text>
                </View>

                { (isNegativeHR) && (
                    <View style={ styles.modalSection }>
                        <Text style={styles.sectionLabel}>
                            { translate('modals.preaching.subTitles.overtimeWorkThisMonth') }
                        </Text>

                        <Text style={styles.sectionValue}>
                            { reamainingOfHoursRequirement }
                        </Text>
                    </View>
                ) }

                <View style={ styles.actionsRow }>
                    <UniButton
                        containerStyle={ styles.okButtonContainer }
                        onPress={ onClose }
                        pressableStyle={{ backgroundColor: 'transparent' }}
                        text={ translate('forms.actions.ok') }
                        textStyle={ styles.okButtonText }
                        uniProps={ (theme) => ({ underlayColor: theme.colors.buttonTranslucent }) }
                    />
                </View>
            </View>
        </Modal>
    );
}

export default PreachingInfoModal;
