import { combineReducers, configureStore } from '@reduxjs/toolkit'

import authReducer from '../slices/authSlice'
import transactionsReducer from '../slices/transactionsSlice'
import categoriesReducer from '../slices/categoriesSlice'
import budgetsReducer from '../slices/budgetsSlice'
import goalsReducer from '../slices/goalsSlice'

const reducer = combineReducers({
    authReducer,
    transactionsReducer,
    categoriesReducer,
    budgetsReducer,
    goalsReducer,
})

export const store = configureStore({
    reducer,
})