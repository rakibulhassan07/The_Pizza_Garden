import { useState, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import useUsers from '../../Hooks/useUsers';
import useOrders from '../../Hooks/useOrders';
import useAdmin from '../../Hooks/useAdmin';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import Swal from 'sweetalert2';
import { FaUsers, FaShoppingBag, FaChartLine, FaDollarSign, FaUserShield, FaSignOutAlt, FaUserCog, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logOut } = useContext(AuthContext);
  const [users, loading, refetch] = useUsers();
  const [orders, ordersLoading, refetchOrders] = useOrders();
  const [isAdmin, isAdminLoading] = useAdmin();
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  // Security check: Redirect if not admin
  useEffect(() => {
    if (!isAdminLoading && !loading) {
      if (!user) {
        navigate('/', { replace: true });
      } else if (!isAdmin) {
        Swal.fire({
          icon: 'error',
          title: 'Access Denied',
          text: 'You do not have permission to access this page.',
          confirmButtonColor: '#dc2626'
        }).then(() => {
          navigate('/', { replace: true });
        });
      }
    }
  }, [user, isAdmin, isAdminLoading, loading, navigate]);

  const handleLogout = () => {
    logOut()
      .then(() => {
        navigate('/');
      })
      .catch(error => console.error('Logout error:', error));
  };

  const handleMakeAdmin = (userId, userName) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Make ${userName} an admin?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, make admin!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        axiosPublic.patch(`/users/admin/${userId}`, {}, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              refetch();
              Swal.fire({
                title: 'Success!',
                text: `${userName} is now an admin.`,
                icon: 'success',
                confirmButtonColor: '#dc2626'
              });
            }
          })
          .catch(error => {
            Swal.fire({
              title: 'Error!',
              text: 'Failed to update user role.',
              icon: 'error',
              confirmButtonColor: '#dc2626'
            });
            console.error('Error making admin:', error);
          });
      }
    });
  };

  const handleRemoveAdmin = (userId, userName) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Remove admin privileges from ${userName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, remove admin!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        axiosPublic.patch(`/users/remove-admin/${userId}`, {}, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              refetch();
              
              // Check if the current user removed their own admin role
              const currentUserItem = users.find(u => u.email === user?.email);
              if (currentUserItem && currentUserItem._id === userId) {
                // Current user removed their own admin role
                Swal.fire({
                  title: 'Success!',
                  text: 'Your admin privileges have been removed. Redirecting to home...',
                  icon: 'success',
                  confirmButtonColor: '#dc2626',
                  timer: 2000,
                  showConfirmButton: false
                }).then(() => {
                  navigate('/');
                });
              } else {
                // Another admin was demoted
                Swal.fire({
                  title: 'Success!',
                  text: `${userName} is now a regular user.`,
                  icon: 'success',
                  confirmButtonColor: '#dc2626'
                });
              }
            }
          })
          .catch(error => {
            Swal.fire({
              title: 'Error!',
              text: 'Failed to remove admin role.',
              icon: 'error',
              confirmButtonColor: '#dc2626'
            });
            console.error('Error removing admin:', error);
          });
      }
    });
  };

  // Calculate statistics
  const totalUsers = users.length;
  const adminUsers = users.filter(u => u.role === 'admin').length;
  const regularUsers = users.filter(u => u.role !== 'admin').length;

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="relative">
          <div className="w-20 h-20 border-8 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl">🍕</span>
          </div>
        </div>
        <p className="mt-6 text-lg text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>🍕 Admin Panel</h2>
          <p className="admin-name">{user?.displayName}</p>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <FaChartLine /> Overview
          </button>
          <button 
            className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <FaUsers /> Users
          </button>
          <button 
            className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <FaShoppingBag /> Orders
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={() => navigate('/')}>
            🏠 Back to Home
          </button>
          <button className="nav-item logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <div className="content-header">
          <h1>Dashboard</h1>
          <div className="admin-badge">
            <FaUserShield /> Admin Access
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon users">
                  <FaUsers />
                </div>
                <div className="stat-details">
                  <h3>Total Users</h3>
                  <p className="stat-number">{totalUsers}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon admins">
                  <FaUserShield />
                </div>
                <div className="stat-details">
                  <h3>Admin Users</h3>
                  <p className="stat-number">{adminUsers}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon customers">
                  <FaUsers />
                </div>
                <div className="stat-details">
                  <h3>Customers</h3>
                  <p className="stat-number">{regularUsers}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon revenue">
                  <FaDollarSign />
                </div>
                <div className="stat-details">
                  <h3>Total Revenue</h3>
                  <p className="stat-number">Coming Soon</p>
                </div>
              </div>
            </div>

            <div className="welcome-card">
              <h2>Welcome to Admin Dashboard</h2>
              <p>Manage your pizza restaurant efficiently from this central hub.</p>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="users-section">
            <div className="section-header">
              <h2>All Users</h2>
              <span className="user-count">{totalUsers} users</span>
            </div>

            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Photo</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((userItem, index) => (
                    <tr key={userItem._id}>
                      <td>{index + 1}</td>
                      <td>
                        <img 
                          src={userItem.photo || 'https://via.placeholder.com/40'} 
                          alt={userItem.name}
                          className="user-photo"
                        />
                      </td>
                      <td>{userItem.name}</td>
                      <td>{userItem.email}</td>
                      <td>
                        <span className={`role-badge ${userItem.role === 'admin' ? 'admin' : 'user'}`}>
                          {userItem.role === 'admin' ? '👑 Admin' : '👤 User'}
                        </span>
                      </td>
                      <td>
                        {userItem.createdAt ? new Date(userItem.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td>
                        {userItem.role !== 'admin' ? (
                          <button 
                            className="make-admin-btn"
                            onClick={() => handleMakeAdmin(userItem._id, userItem.name)}
                          >
                            <FaUserCog /> Make Admin
                          </button>
                        ) : userItem.email === user?.email ? (
                          <button 
                            className="remove-admin-btn"
                            onClick={() => handleRemoveAdmin(userItem._id, userItem.name)}
                          >
                            <FaUserCog /> Remove My Admin
                          </button>
                        ) : (
                          <span className="admin-label">Admin User</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="orders-section">
            <div className="section-header">
              <h2>All Orders</h2>
              <span className="user-count">{orders.length} orders</span>
            </div>

            {ordersLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
                </div>
              </div>
            ) : orders.length === 0 ? (
              <div className="coming-soon">
                <FaShoppingBag className="coming-soon-icon" />
                <h3>No Orders Yet</h3>
                <p>Customer orders will appear here once they start placing orders.</p>
              </div>
            ) : (
              <div className="users-table-container">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Order Number</th>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Area</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, index) => (
                      <tr key={order._id}>
                        <td>{index + 1}</td>
                        <td>
                          <span className="order-number">{order.orderNumber}</span>
                        </td>
                        <td>{order.customerInfo?.fullName || order.fullName || 'N/A'}</td>
                        <td>{order.customerInfo?.phoneNumber || order.phoneNumber || 'N/A'}</td>
                        <td>{order.customerInfo?.deliveryArea || order.deliveryArea || 'N/A'}</td>
                        <td>{order.items?.length || 0} items</td>
                        <td>৳{order.total}</td>
                        <td>
                          <span className={`status-badge ${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'N/A'}
                        </td>
                        <td>
                          <button 
                            className="view-order-btn"
                            onClick={() => {
                              const customerInfo = order.customerInfo || {};
                              Swal.fire({
                                title: `Order #${order.orderNumber}`,
                                html: `
                                  <div style="text-align: left;">
                                    <p><strong>Customer:</strong> ${customerInfo.fullName || 'N/A'}</p>
                                    <p><strong>Phone:</strong> ${customerInfo.phoneNumber || 'N/A'}</p>
                                    <p><strong>Area:</strong> ${customerInfo.deliveryArea || 'N/A'}</p>
                                    <p><strong>Address:</strong> ${customerInfo.fullAddress || 'N/A'}</p>
                                    <p><strong>Payment:</strong> ${order.paymentMethod || customerInfo.paymentMethod || 'N/A'}</p>
                                    ${customerInfo.specialInstructions ? `<p><strong>Instructions:</strong> ${customerInfo.specialInstructions}</p>` : ''}
                                    <hr style="margin: 15px 0;">
                                    <p><strong>Items:</strong></p>
                                    <ul style="list-style: none; padding: 0;">
                                      ${order.items?.map(item => `
                                        <li style="margin: 5px 0;">
                                          ${item.name} ${item.size ? `(${item.size})` : ''} × ${item.quantity} - ৳${item.price * item.quantity}
                                        </li>
                                      `).join('') || 'No items'}
                                    </ul>
                                    <hr style="margin: 15px 0;">
                                    <p><strong>Subtotal:</strong> ৳${order.subtotal || 0}</p>
                                    <p><strong>Delivery Fee:</strong> ৳${order.deliveryFee || 0}</p>
                                    <p style="font-size: 18px;"><strong>Total:</strong> ৳${order.total || 0}</p>
                                  </div>
                                `,
                                width: 600,
                                confirmButtonColor: '#dc2626'
                              });
                            }}
                          >
                            <FaEye /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
