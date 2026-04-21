import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { toast } from 'react-toastify'
import { categoriesApi, getAuthHeaders } from '../../api/api'

export const getCategories = createAsyncThunk(
    'categories/getCategories',
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(categoriesApi, {
                headers: getAuthHeaders(),
            })

            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при загрузке категорий'
            return rejectWithValue(message)
        }
    }
)

export const addCategory = createAsyncThunk(
    'categories/addCategory',
    async (categoryData, { rejectWithValue }) => {
        try {
            const res = await axios.post(categoriesApi, categoryData, {
                headers: getAuthHeaders(),
            })

            toast.success('Категория добавлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при добавлении категории'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const updateCategory = createAsyncThunk(
    'categories/updateCategory',
    async ({ id, updatedData }, { rejectWithValue }) => {
        try {
            const res = await axios.patch(`${categoriesApi}/${id}`, updatedData, {
                headers: getAuthHeaders(),
            })

            toast.success('Категория обновлена')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при обновлении категории'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const deleteCategory = createAsyncThunk(
    'categories/deleteCategory',
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`${categoriesApi}/${id}`, {
                headers: getAuthHeaders(),
            })

            toast.success('Категория удалена')
            return id
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при удалении категории'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

const categoriesSlice = createSlice({
    name: 'categories',
    initialState: {
        categories: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getCategories.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(getCategories.fulfilled, (state, action) => {
                state.loading = false
                state.categories = action.payload
            })
            .addCase(getCategories.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(addCategory.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(addCategory.fulfilled, (state, action) => {
                state.loading = false
                state.categories.unshift(action.payload)
            })
            .addCase(addCategory.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(updateCategory.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(updateCategory.fulfilled, (state, action) => {
                state.loading = false
                state.categories = state.categories.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                )
            })
            .addCase(updateCategory.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(deleteCategory.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.loading = false
                state.categories = state.categories.filter(
                    (item) => item.id !== action.payload
                )
            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    },
})

export default categoriesSlice.reducer
