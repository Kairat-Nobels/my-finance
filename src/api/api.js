const API_URL = 'https://2b7d218caf34951a.mokky.dev/'

// AUTH
export const loginApi = API_URL + 'auth'
export const registerApi = API_URL + 'register'
export const meApi = API_URL + 'auth_me'

// MAIN DATA
export const usersApi = API_URL + 'users'
export const categoriesApi = API_URL + 'categories'
export const transactionsApi = API_URL + 'transactions'
export const budgetsApi = API_URL + 'budgets'
export const goalsApi = API_URL + 'goals'

export const getAuthHeaders = () => {
    const token = localStorage.getItem('token')

    return {
        Authorization: `Bearer ${token}`,
    }
}