import { ReactNode } from 'react';
import { TouchableHighlight, View } from 'react-native';
import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';

/* Config */
import { timeAdapter, publisherService } from '@config/di';

/* Entities */
import { PreachingEntity } from '@domain/entities';

/* Components */
import { TableCell } from '@ui/components';

/* Hooks */
import { usePreaching } from '@preaching/hooks';

/* Styles */
import { styles } from './styles';

const UniTableCell = withUnistyles(TableCell);
const UniTouchableHighlight = withUnistyles(TouchableHighlight);

/**
 * This component is responsible for displaying a table that contains the data
 * of the preaching days of the selectedDate.
 *
 * @returns {ReactNode} The table component with the data of the preaching days.
 */
export const PreachingTable = (): ReactNode => {
    const TABLE_PREACHING_HEADERS = publisherService.TABLE_PREACHING_HEADERS;

    const router = useRouter();

    const { preachings, setSelectedPreaching } = usePreaching();

    /**
     * I'm going to navigate to a screen called AddOrEditPreachingScreen, and I'm going to pass it a
     * preaching object.
     *
     * @param {PreachingEntity} preaching - The preaching object.
     * @return {void} This function does not return anything.
     */
    const handleGoToEditPreaching = (preaching: PreachingEntity): void => {
        setSelectedPreaching(preaching);
        router.navigate('/(app)/(tabs)/preaching/pioner/add-or-edit');
    }

    return (
        <View
            style={ styles.table }
            testID="preaching-table"
        >

            {/* Table header */}
            <View style={ styles.tableRow }>
                { TABLE_PREACHING_HEADERS.map((head, index) => (
                    <UniTableCell
                        key={ head }
                        style={{ width: (index <= 1) ? '17.5%' : '32.5%' }}
                        text={ head }
                    />
                )) }
            </View>

            {/* Table body */}
            { preachings.map((preaching, index) => (
                <UniTouchableHighlight
                    key={ preaching.id }
                    onPress={ () => handleGoToEditPreaching(preaching) }
                    testID="preaching-table-row"
                    uniProps={ (theme) => ({ underlayColor: theme.colors.tableHover }) }
                >
                    <View style={ styles.tableRow }>
                        <UniTableCell
                            style={ styles.tableCell }
                            text={ (index + 1).toString() }
                        />

                        <UniTableCell
                            style={ styles.tableCell }
                            text={ timeAdapter.format(preaching.day, timeAdapter.formats.DAY) }
                        />

                        <UniTableCell
                            style={ styles.tableCellWide }
                            text={ timeAdapter.format(preaching.initHour, timeAdapter.formats.HOURS_MINUTES) }
                        />

                        <UniTableCell
                            style={ styles.tableCellWide }
                            text={ timeAdapter.format(preaching.finalHour, timeAdapter.formats.HOURS_MINUTES) }
                        />
                    </View>
                </UniTouchableHighlight>
            )) }

            {/* Table footer */}
            <View style={ styles.tableRow }>
                <UniTableCell
                    style={ styles.tableFooterLabel }
                    text="Total"
                />

                <UniTableCell
                    style={ styles.tableFooterValue }
                    text={ `${ timeAdapter.sumHours(preachings.map(p => ({ init: p.initHour, finish: p.finalHour }))) }H` }
                />
            </View>
        </View>
    );
}
