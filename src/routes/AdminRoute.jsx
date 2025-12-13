import { Navigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import useAdmin from '../Hooks/useAdmin';

const AdminRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const [isAdmin, isAdminLoading] = useAdmin();
    const location = useLocation();
    
    // Show loading while checking authentication and admin status
    if (loading || isAdminLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="relative">
                    <div className="w-20 h-20 border-8 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl">🍕</span>
                    </div>
                </div>
            </div>
        );
    }

    // First check: User must be logged in
    if (!user) {
        return <Navigate to='/' state={{ from: location }} replace />;
    }

    // Second check: User must be an admin
    if (!isAdmin) {
        return <Navigate to='/' state={{ from: location }} replace />;
    }
    
    // Both checks passed: user is logged in AND is an admin
    return children;
};

export default AdminRoute;
