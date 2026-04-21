import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { toast } from 'react-toastify'
import { goalsApi, getAuthHeaders } from '../../api/api'

export const getGoals = createAsyncThunk(
    'goals/getGoals',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(goalsApi, {
                headers: getAuthHeaders(),
            })

            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при загрузке целей'
            return rejectWithValue(message)
        }
    }
)

export const addGoal = createAsyncThunk(
    'goals/addGoal',
    async (goalData, { rejectWithValue }) => {
        try {
            const res = await axios.post(goalsApi, goalData, {
                headers: getAuthHeaders(),
            })

            toast.success('Цель добавлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при добавлении цели'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const updateGoal = createAsyncThunk(
    'goals/updateGoal',
    async ({ id, updatedData }, { rejectWithValue }) => {
        try {
            const res = await axios.patch(`${goalsApi}/${id}`, updatedData, {
                headers: getAuthHeaders(),
            })

            toast.success('Цель обновлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при обновлении цели'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const deleteGoal = createAsyncThunk(
    'goals/deleteGoal',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`${goalsApi}/${id}`, {
                headers: getAuthHeaders(),
            })

            toast.success('Цель удалена')
            return id
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при удалении цели'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

const goalsSlice = createSlice({
    name: 'goals',
    initialState: {
        goals: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getGoals.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getGoals.fulfilled, (state, action) => {
                state.loading = false
                state.goals = action.payload
            })
            .addCase(getGoals.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addGoal.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addGoal.fulfilled, (state, action) => {
                state.loading = false
                state.goals.unshift(action.payload)
            })
            .addCase(addGoal.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(updateGoal.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateGoal.fulfilled, (state, action) => {
                state.loading = false
                state.goals = state.goals.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                )
            })
            .addCase(updateGoal.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(deleteGoal.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteGoal.fulfilled, (state, action) => {
                state.loading = false
                state.goals = state.goals.filter(
                    (item) => item.id !== action.payload
                )
            })
            .addCase(deleteGoal.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    },
})

export default goalsSlice.reducer
