import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import axios from 'axios'
import { loginApi, meApi, registerApi } from '../../api/api'

const savedToken = localStorage.getItem('token')
const savedUser = localStorage.getItem('currentUser')

export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (userData, { rejectWithValue }) => {
        try {
            const res = await axios.post(registerApi, userData)

            toast.success('Регистрация прошла успешно')
            return res.data
        } catch (error) {
            const message =
                error.response?.data?.message || 'Ошибка при регистрации'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const res = await axios.post(loginApi, { email, password })

            const token = res.data?.token

            if (!token) {
                throw new Error('Токен не получен')
            }

            localStorage.setItem('token', token)

            const meRes = await axios.get(meApi, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            localStorage.setItem('currentUser', JSON.stringify(meRes.data))

            toast.success('Вход выполнен успешно')

            return {
                token,
                user: meRes.data,
            }
        } catch (error) {
            const message =
                error.response?.data?.message || 'Неверный email или пароль'
            toast.error(message)
            return rejectWithValue(message)
        }
    }
)

export const checkAuth = createAsyncThunk(
    'auth/checkAuth',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('token')

            if (!token) {
                return rejectWithValue('Токен отсутствует')
            }

            const res = await axios.get(meApi, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            localStorage.setItem('currentUser', JSON.stringify(res.data))

            return {
                token,
                user: res.data,
            }
        } catch (error) {
            localStorage.removeItem('token')
            localStorage.removeItem('currentUser')

            const message =
                error.response?.data?.message || 'Сессия недействительна'
            return rejectWithValue(message)
        }
    }
)

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
    toast.success('Вы вышли из аккаунта')
    return true
})

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: savedUser ? JSON.parse(savedUser) : null,
        token: savedToken || null,
        isAuth: !!savedToken,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

            .addCase(loginUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
                state.isAuth = true
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.isAuth = false
                state.user = null
                state.token = null
            })

            .addCase(checkAuth.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
                state.isAuth = true
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.isAuth = false
                state.user = null
                state.token = null
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null
                state.token = null
                state.isAuth = false
                state.loading = false
                state.error = null
            })
    },
})

export default authSlice.reducer
