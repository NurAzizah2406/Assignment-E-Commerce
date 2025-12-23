import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, StoreInfo } from '../types'

interface UserContextType {
    user: User;
    isAuthenticated: boolean;
    login: (userData: Partial<User>) => void;
    register: (userData: Partial<User>) => void;
    logout: () => void;
    openStore: (storeData: Partial<StoreInfo>) => void;
    updateProfile: (newData: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User>(() => {
        const savedUser = localStorage.getItem('user_profile')
        return savedUser ? JSON.parse(savedUser) : {
            name: 'Andi Pratama',
            email: 'andi.pratama@example.com',
            avatar: 'https://i.pravatar.cc/150?u=andi',
            hasStore: false,
            storeInfo: null,
            joinDate: 'Oktober 2023'
        }
    })

    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        return !!localStorage.getItem('user_token')
    })

    useEffect(() => {
        localStorage.setItem('user_profile', JSON.stringify(user))
    }, [user])

    const login = (userData: Partial<User>) => {
        // Mock token persistence
        localStorage.setItem('user_token', 'mock_token_123')
        setUser(prev => ({ ...prev, ...userData }))
        setIsAuthenticated(true)
    }

    const register = (userData: Partial<User>) => {
        localStorage.setItem('user_token', 'mock_token_456')
        setUser(prev => ({ ...prev, ...userData }))
        setIsAuthenticated(true)
    }

    const logout = () => {
        localStorage.removeItem('user_token')
        setIsAuthenticated(false)
        // Optionally clear user data or keep it for the "Andi" mock
    }

    const openStore = (storeData: Partial<StoreInfo>) => {
        setUser(prev => ({
            ...prev,
            hasStore: true,
            storeInfo: {
                name: storeData.name || '',
                slug: storeData.slug || '',
                address: storeData.address || '',
                city: storeData.city || '',
                joinedAt: new Date().toISOString(),
                rating: 0,
                followers: 0
            }
        }))
    }

    const updateProfile = (newData: Partial<User>) => {
        setUser(prev => ({ ...prev, ...newData }))
    }

    return (
        <UserContext.Provider value={{
            user,
            isAuthenticated,
            login,
            register,
            logout,
            openStore,
            updateProfile
        }}>
            {children}
        </UserContext.Provider>
    )
}

export const useUser = () => {
    const context = useContext(UserContext)
    if (!context) {
        throw new Error('useUser must be used within a UserProvider')
    }
    return context
}
