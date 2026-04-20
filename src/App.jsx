import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Layout from './pages/Layout/Layout'
import HomePage from './pages/HomePage/HomePage'
import DashboardPage from './pages/DashboardPage/DashboardPage'
import TransactionsPage from './pages/TransactionsPage/TransactionsPage'
import CategoriesPage from './pages/CategoriesPage/CategoriesPage'
import BudgetsPage from './pages/BudgetsPage/BudgetsPage'
import GoalsPage from './pages/GoalsPage/GoalsPage'
import ProfilePage from './pages/ProfilePage/ProfilePage'
import LoginPage from './pages/LoginPage/LoginPage'
import RegisterPage from './pages/RegisterPage/RegisterPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<HomePage />} />
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="transactions" element={<TransactionsPage />} />
                        <Route path="categories" element={<CategoriesPage />} />
                        <Route path="budgets" element={<BudgetsPage />} />
                        <Route path="goals" element={<GoalsPage />} />
                        <Route path="profile" element={<ProfilePage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="register" element={<RegisterPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
