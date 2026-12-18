import Reactotron, { openInEditor, trackGlobalErrors, ReactotronReactNative } from 'reactotron-react-native';
import mmkvPlugin from 'reactotron-react-native-mmkv';

import { mmkvStorage } from '@infrastructure/adapters';

const reactotron = Reactotron
    .configure({
        name: 'JW Reports'
    })
    .useReactNative()
    .use(openInEditor())
    .use(mmkvPlugin<ReactotronReactNative>({ storage: mmkvStorage }))
    .use(trackGlobalErrors() as any)
    .connect();

export default reactotron;