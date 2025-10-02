import { legacy_createStore as createStore, combineReducers, applyMiddleware} from 'redux'
import { countReducer } from './countReducer';
import { userReducer } from './userReducer';
import { composeWithDevTools } from '@redux-devtools/extension';
// import { thunk } from 'redux-thunk';
import createSagaMiddleware from 'redux-saga';
import { rootWatcher } from '../saga';

const sagaMiddleware = createSagaMiddleware();

const rootReducer = combineReducers({
    count: countReducer,
    user: userReducer
});

export const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(sagaMiddleware)));

sagaMiddleware.run(rootWatcher)