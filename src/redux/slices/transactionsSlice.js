import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { toast } from 'react-toastify'
import { transactionsApi, getAuthHeaders } from '../../api/api'

export const getTransactions = createAsyncThunk(
    'transactions/getTransactions',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(transactionsApi, {
                headers: getAuthHeaders(),
            })

            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при загрузке транзакций'
            return rejectWithValue(message)
        }
    }
)

export const addTransaction = createAsyncThunk(
    'transactions/addTransaction',
    async (transactionData, { rejectWithValue }) => {
        try {
            const res = await axios.post(transactionsApi, transactionData, {
                headers: getAuthHeaders(),
            })

            toast.success('Транзакция добавлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при добавлении транзакции'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const updateTransaction = createAsyncThunk(
    'transactions/updateTransaction',
    async ({ id, updatedData }, { rejectWithValue }) => {
        try {
            const res = await axios.patch(`${transactionsApi}/${id}`, updatedData, {
                headers: getAuthHeaders(),
            })

            toast.success('Транзакция обновлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при обновлении транзакции'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const deleteTransaction = createAsyncThunk(
    'transactions/deleteTransaction',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`${transactionsApi}/${id}`, {
                headers: getAuthHeaders(),
            })

            toast.success('Транзакция удалена')
            return id
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при удалении транзакции'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

const transactionsSlice = createSlice({
    name: 'transactions',
    initialState: {
        transactions: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getTransactions.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getTransactions.fulfilled, (state, action) => {
                state.loading = false
                state.transactions = action.payload
            })
            .addCase(getTransactions.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addTransaction.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addTransaction.fulfilled, (state, action) => {
                state.loading = false
                state.transactions.unshift(action.payload)
            })
            .addCase(addTransaction.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(updateTransaction.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateTransaction.fulfilled, (state, action) => {
                state.loading = false
                state.transactions = state.transactions.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                )
            })
            .addCase(updateTransaction.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(deleteTransaction.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteTransaction.fulfilled, (state, action) => {
                state.loading = false
                state.transactions = state.transactions.filter(
                    (item) => item.id !== action.payload
                )
            })
            .addCase(deleteTransaction.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    },
})

export default transactionsSlice.reducer
