import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { toast } from 'react-toastify'
import { budgetsApi, getAuthHeaders } from '../../api/api'

export const getBudgets = createAsyncThunk(
    'budgets/getBudgets',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(budgetsApi, {
                headers: getAuthHeaders(),
            })

            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при загрузке бюджетов'
            return rejectWithValue(message)
        }
    }
)

export const addBudget = createAsyncThunk(
    'budgets/addBudget',
    async (budgetData, { rejectWithValue }) => {
        try {
            const res = await axios.post(budgetsApi, budgetData, {
                headers: getAuthHeaders(),
            })

            toast.success('Бюджет добавлен')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при добавлении бюджета'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const updateBudget = createAsyncThunk(
    'budgets/updateBudget',
    async ({ id, updatedData }, { rejectWithValue }) => {
        try {
            const res = await axios.patch(`${budgetsApi}/${id}`, updatedData, {
                headers: getAuthHeaders(),
            })

            toast.success('Бюджет обновлён')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при обновлении бюджета'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const deleteBudget = createAsyncThunk(
    'budgets/deleteBudget',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`${budgetsApi}/${id}`, {
                headers: getAuthHeaders(),
            })

            toast.success('Бюджет удалён')
            return id
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при удалении бюджета'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

const budgetsSlice = createSlice({
    name: 'budgets',
    initialState: {
        budgets: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getBudgets.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getBudgets.fulfilled, (state, action) => {
                state.loading = false
                state.budgets = action.payload
            })
            .addCase(getBudgets.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addBudget.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addBudget.fulfilled, (state, action) => {
                state.loading = false
                state.budgets.unshift(action.payload)
            })
            .addCase(addBudget.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(updateBudget.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateBudget.fulfilled, (state, action) => {
                state.loading = false
                state.budgets = state.budgets.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                )
            })
            .addCase(updateBudget.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(deleteBudget.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteBudget.fulfilled, (state, action) => {
                state.loading = false
                state.budgets = state.budgets.filter(
                    (item) => item.id !== action.payload
                )
            })
            .addCase(deleteBudget.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    },
})

export default budgetsSlice.reducer
