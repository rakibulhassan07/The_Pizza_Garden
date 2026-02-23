import { useState, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import useUsers from '../../Hooks/useUsers';
import useOrders from '../../Hooks/useOrders';
import useMenu from '../../Hooks/useMenu';
import useAdmin from '../../Hooks/useAdmin';
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import Swal from 'sweetalert2';
import { FaUsers, FaShoppingBag, FaChartLine, FaDollarSign, FaUserShield, FaSignOutAlt, FaUserCog, FaEye, FaUtensils, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logOut } = useContext(AuthContext);
  const [users, loading, refetch] = useUsers();
  const [orders, ordersLoading, refetchOrders] = useOrders();
  const [menu, menuLoading, refetchMenu] = useMenu();
  const [isAdmin, isAdminLoading] = useAdmin();
  const [activeTab, setActiveTab] = useState('overview');
  const [editingItem, setEditingItem] = useState(null);
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  // Security check: Redirect if not admin (defense in depth)
  useEffect(() => {
    if (!isAdminLoading && !loading) {
      // Not logged in - redirect immediately
      if (!user) {
        navigate('/', { replace: true });
        return;
      }
      
      // Logged in but not admin - show error and redirect
      if (!isAdmin) {
        Swal.fire({
          icon: 'error',
          title: 'Access Denied',
          text: 'You do not have administrator privileges.',
          confirmButtonColor: '#dc2626',
          allowOutsideClick: false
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
    // Check if trying to remove self
    const isRemovingSelf = users.find(u => u._id === userId && u.email === user?.email);
    
    Swal.fire({
      title: 'Are you sure?',
      text: isRemovingSelf 
        ? 'You are about to delete your own admin account. You will be logged out and your account will be permanently deleted.' 
        : `Delete ${userName}'s admin account? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: isRemovingSelf ? 'Yes, delete my account' : 'Yes, delete admin!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        axiosPublic.delete(`/users/${userId}`, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              // If removing own admin access, logout and redirect
              if (isRemovingSelf) {
                Swal.fire({
                  title: 'Success!',
                  text: 'Your account has been deleted. Logging out...',
                  icon: 'success',
                  confirmButtonColor: '#dc2626',
                  timer: 2000,
                  showConfirmButton: false
                }).then(() => {
                  logOut().then(() => {
                    navigate('/', { replace: true });
                  });
                });
              } else {
                // Removing someone else's admin - just refetch and show success
                refetch();
                Swal.fire({
                  title: 'Deleted!',
                  text: `${userName}'s account has been permanently deleted.`,
                  icon: 'success',
                  confirmButtonColor: '#dc2626'
                });
              }
            }
          })
          .catch(error => {
            Swal.fire({
              title: 'Error!',
              text: 'Failed to delete admin account.',
              icon: 'error',
              confirmButtonColor: '#dc2626'
            });
            console.error('Error deleting admin:', error);
          });
      }
    });
  };

  const handleAddAdminByEmail = () => {
    Swal.fire({
      title: 'Add New Admin',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Enter Email Address:</label>
          <input 
            id="admin-email" 
            type="email" 
            class="swal2-input" 
            placeholder="admin@example.com"
            style="width: 100%; margin: 0;"
          />
          <p style="margin-top: 12px; font-size: 14px; color: #6b7280;">
            The person will be created as admin immediately. Their name and photo will be updated when they login with Google.
          </p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Add Admin',
      cancelButtonText: 'Cancel',
      preConfirm: () => {
        const email = document.getElementById('admin-email').value;
        if (!email) {
          Swal.showValidationMessage('Please enter an email address');
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          Swal.showValidationMessage('Please enter a valid email address');
          return false;
        }
        return email;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const email = result.value;
        
        // Show loading
        Swal.fire({
          title: 'Adding Admin...',
          text: 'Please wait',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });
        
        // Create admin user
        axiosPublic.post('/users/create-admin', 
          { email: email },
          { 
            params: { email: user?.email }
          }
        )
          .then(res => {
            if (res.data.success) {
              refetch();
              Swal.fire({
                title: 'Success!',
                text: `${email} has been added as admin. They can login now.`,
                icon: 'success',
                confirmButtonColor: '#dc2626'
              });
            }
          })
          .catch(error => {
            const errorMsg = error.response?.data?.message || 'Failed to add admin.';
            Swal.fire({
              title: 'Error!',
              text: errorMsg,
              icon: 'error',
              confirmButtonColor: '#dc2626'
            });
            console.error('Error adding admin:', error);
          });
      }
    });
  };

  const handleUpdateOrderStatus = (orderId, currentStatus, orderNumber) => {
    // Prevent updating completed orders
    if (currentStatus === 'completed') {
      Swal.fire({
        icon: 'info',
        title: 'Order Already Completed',
        html: `
          <div style="text-align: center; padding: 20px 0;">
            <div style="font-size: 4rem; margin-bottom: 15px;">✔️</div>
            <p style="font-size: 1rem; color: #6b7280;">This order is already marked as completed and cannot be updated.</p>
          </div>
        `,
        confirmButtonColor: '#dc2626'
      });
      return;
    }

    const statusOptions = [
      { value: 'pending', label: 'Pending', icon: '⏳', color: '#fef3c7', textColor: '#92400e', desc: 'Order received, awaiting completion' },
      { value: 'completed', label: 'Completed', icon: '✔️', color: '#d1fae5', textColor: '#065f46', desc: 'Order successfully completed' }
    ];

    let selectedStatus = currentStatus;

    Swal.fire({
      title: `<div style="display: flex; align-items: center; gap: 10px; justify-content: center;">
                <span style="font-size: 2rem;">📋</span>
                <span>Update Order Status</span>
              </div>`,
      html: `
        <div style="text-align: center; margin-bottom: 15px;">
          <div style="display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #dc2626, #991b1b); color: white; border-radius: 50px; font-weight: 600; font-size: 1.1rem;">
            Order #${orderNumber}
          </div>
        </div>
        <div style="text-align: left; margin-top: 20px;">
          <p style="font-weight: 600; margin-bottom: 15px; color: #374151; font-size: 1rem;">Select New Status:</p>
          <div id="status-options" style="display: grid; gap: 12px; max-height: 400px; overflow-y: auto; padding-right: 5px;">
            ${statusOptions.map(option => `
              <div class="status-option" data-value="${option.value}" style="
                padding: 15px;
                border: 3px solid ${option.value === currentStatus ? '#dc2626' : '#e5e7eb'};
                border-radius: 12px;
                cursor: pointer;
                transition: all 0.3s ease;
                background: ${option.value === currentStatus ? option.color : 'white'};
                display: flex;
                align-items: center;
                gap: 12px;
                position: relative;
              " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 16px rgba(0,0,0,0.1)';" 
                 onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                <div style="
                  width: 50px;
                  height: 50px;
                  background: ${option.color};
                  border-radius: 10px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-size: 1.5rem;
                  flex-shrink: 0;
                ">${option.icon}</div>
                <div style="flex: 1; text-align: left;">
                  <div style="font-weight: 700; color: ${option.textColor}; font-size: 1rem; margin-bottom: 3px;">
                    ${option.label}
                  </div>
                  <div style="font-size: 0.85rem; color: #6b7280;">
                    ${option.desc}
                  </div>
                </div>
                ${option.value === currentStatus ? `
                  <div style="
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    background: #dc2626;
                    color: white;
                    padding: 4px 10px;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 600;
                  ">Current</div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        <style>
          .status-option:hover {
            border-color: #dc2626 !important;
          }
          #status-options::-webkit-scrollbar {
            width: 8px;
          }
          #status-options::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          #status-options::-webkit-scrollbar-thumb {
            background: #dc2626;
            border-radius: 10px;
          }
          #status-options::-webkit-scrollbar-thumb:hover {
            background: #991b1b;
          }
        </style>
      `,
      width: 600,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: '<span style="display: flex; align-items: center; gap: 8px;"><span>🔄</span> Update Status</span>',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: 'status-update-popup',
        title: 'status-update-title'
      },
      didOpen: () => {
        const options = document.querySelectorAll('.status-option');
        options.forEach(option => {
          option.addEventListener('click', function() {
            selectedStatus = this.getAttribute('data-value');
            options.forEach(opt => {
              opt.style.border = '3px solid #e5e7eb';
              opt.style.background = 'white';
            });
            this.style.border = '3px solid #dc2626';
            const optionData = statusOptions.find(o => o.value === selectedStatus);
            this.style.background = optionData.color;
          });
        });
      },
      preConfirm: () => {
        return selectedStatus;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const newStatus = result.value;
        
        // Don't update if status hasn't changed
        if (newStatus === currentStatus) {
          Swal.fire({
            icon: 'info',
            title: 'No Changes',
            text: 'The status is already set to this value.',
            confirmButtonColor: '#dc2626'
          });
          return;
        }
        
        // Show loading
        Swal.fire({
          title: '<div style="display: flex; align-items: center; gap: 10px; justify-content: center;"><div style="width: 40px; height: 40px; border: 4px solid #fee2e2; border-top: 4px solid #dc2626; border-radius: 50%; animation: spin 1s linear infinite;"></div><span>Updating Status...</span></div>',
          html: '<p style="color: #6b7280; margin-top: 10px;">Please wait while we update the order status</p>',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => {
            const style = document.createElement('style');
            style.innerHTML = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
            document.head.appendChild(style);
          }
        });
        
        const selectedOption = statusOptions.find(opt => opt.value === newStatus);
        
        // Update order status
        axiosPublic.patch(`/orders/${orderId}`, 
          { status: newStatus },
          { 
            params: { email: user?.email }
          }
        )
          .then(res => {
            if (res.data.success) {
              refetchOrders();
              Swal.fire({
                icon: 'success',
                title: '<span style="color: #065f46;">Status Updated Successfully!</span>',
                html: `
                  <div style="text-align: center; padding: 20px 0;">
                    <div style="font-size: 4rem; margin-bottom: 15px;">${selectedOption.icon}</div>
                    <p style="font-size: 1.1rem; color: #374151; margin-bottom: 10px;">
                      Order #${orderNumber} is now marked as
                    </p>
                    <div style="display: inline-block; padding: 12px 24px; background: ${selectedOption.color}; color: ${selectedOption.textColor}; border-radius: 50px; font-weight: 700; font-size: 1.2rem;">
                      ${selectedOption.label}
                    </div>
                  </div>
                `,
                confirmButtonColor: '#dc2626',
                confirmButtonText: 'Great!'
              });
            }
          })
          .catch(error => {
            const errorMsg = error.response?.data?.message || 'Failed to update order status.';
            Swal.fire({
              icon: 'error',
              title: 'Update Failed',
              text: errorMsg,
              confirmButtonColor: '#dc2626'
            });
            console.error('Error updating order status:', error);
          });
      }
    });
  };

  // Menu Management Functions
  const handleEditMenuItem = (item) => {
    setEditingItem(item);
    
    Swal.fire({
      title: '<span style="color: #dc2626;">🍕 Edit Menu Item</span>',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Item Name:</label>
          <input id="item-name" type="text" value="${item.name || ''}" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" />
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Description:</label>
          <textarea id="item-description" class="swal2-input" style="width: 100%; height: 80px; margin: 0 0 15px 0;" placeholder="Item description">${item.description || ''}</textarea>
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Category:</label>
          <select id="item-category" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;">
            <option value="Pizza" ${item.category === 'Pizza' ? 'selected' : ''}>Pizza</option>
            <option value="Pasta" ${item.category === 'Pasta' ? 'selected' : ''}>Pasta</option>
            <option value="Burger" ${item.category === 'Burger' ? 'selected' : ''}>Burger</option>
            <option value="Sandwich" ${item.category === 'Sandwich' ? 'selected' : ''}>Sandwich</option>
            <option value="Chowmeine" ${item.category === 'Chowmeine' ? 'selected' : ''}>Chowmeine</option>
            <option value="Shawarma" ${item.category === 'Shawarma' ? 'selected' : ''}>Shawarma</option>
            <option value="Momos" ${item.category === 'Momos' ? 'selected' : ''}>Momos</option>
            <option value="Wings" ${item.category === 'Wings' ? 'selected' : ''}>Wings</option>
            <option value="Fry" ${item.category === 'Fry' ? 'selected' : ''}>Fry</option>
            <option value="Drinks" ${item.category === 'Drinks' ? 'selected' : ''}>Drinks</option>
            <option value="Soup" ${item.category === 'Soup' ? 'selected' : ''}>Soup</option>
            <option value="Salad" ${item.category === 'Salad' ? 'selected' : ''}>Salad</option>
            <option value="Smoothie" ${item.category === 'Smoothie' ? 'selected' : ''}>Smoothie</option>
            <option value="Special Combo Offer" ${item.category === 'Special Combo Offer' ? 'selected' : ''}>Special Combo Offer</option>
          </select>
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Price (BDT):</label>
          <input id="item-price" type="number" value="${item.price || ''}" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" min="0" step="1" />
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Image URL:</label>
          <input id="item-image" type="url" value="${item.image || ''}" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" placeholder="https://..." />
          
          <div style="display: flex; align-items: center; margin-bottom: 15px;">
            <input id="item-available" type="checkbox" ${item.isAvailable !== false ? 'checked' : ''} style="margin-right: 8px;" />
            <label for="item-available" style="font-weight: 600;">Available for order</label>
          </div>
        </div>
      `,
      width: 600,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: '💾 Save Changes',
      cancelButtonText: 'Cancel',
      preConfirm: () => {
        const name = document.getElementById('item-name').value;
        const description = document.getElementById('item-description').value;
        const category = document.getElementById('item-category').value;
        const price = document.getElementById('item-price').value;
        const image = document.getElementById('item-image').value;
        const isAvailable = document.getElementById('item-available').checked;

        if (!name.trim()) {
          Swal.showValidationMessage('Item name is required');
          return false;
        }
        
        if (price && price <= 0) {
          Swal.showValidationMessage('Price must be greater than 0');
          return false;
        }

        // Only include fields that have values or have been explicitly set
        const updateData = {};
        
        if (name.trim()) updateData.name = name.trim();
        if (description.trim()) updateData.description = description.trim();
        if (category) updateData.category = category;
        if (price) updateData.price = parseInt(price);
        if (image.trim()) updateData.image = image.trim();
        updateData.isAvailable = isAvailable; // Always include availability

        return updateData;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedData = result.value;
        
        // Show loading
        Swal.fire({
          title: 'Updating Menu Item...',
          html: 'Please wait while we update the menu item',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        // Update menu item
        axiosPublic.patch(`/menu/${item._id}`, updatedData, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              refetchMenu();
              Swal.fire({
                icon: 'success',
                title: 'Menu Item Updated!',
                text: 'The menu item has been successfully updated.',
                confirmButtonColor: '#dc2626'
              });
            }
          })
          .catch(error => {
            const errorMsg = error.response?.data?.message || 'Failed to update menu item.';
            Swal.fire({
              icon: 'error',
              title: 'Update Failed',
              text: errorMsg,
              confirmButtonColor: '#dc2626'
            });
            console.error('Error updating menu item:', error);
          });
      }
    });
  };

  const handleDeleteMenuItem = (item) => {
    Swal.fire({
      title: 'Are you sure?',
      html: `
        <div style="text-align: center;">
          <div style="font-size: 4rem; margin-bottom: 15px;">🗑️</div>
          <p style="font-size: 1.1rem; margin-bottom: 10px;">This will permanently delete:</p>
          <div style="background: #fee2e2; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h3 style="margin: 0; color: #dc2626;">${item.name}</h3>
            <p style="margin: 5px 0 0 0; color: #6b7280;">${item.category} - ৳${item.price}</p>
          </div>
          <p style="color: #ef4444; font-weight: 600;">This action cannot be undone!</p>
        </div>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: '🗑️ Yes, Delete It',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // Show loading
        Swal.fire({
          title: 'Deleting Menu Item...',
          html: 'Please wait while we remove the menu item',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        // Delete menu item
        axiosPublic.delete(`/menu/${item._id}`, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              refetchMenu();
              Swal.fire({
                icon: 'success',
                title: 'Menu Item Deleted!',
                text: 'The menu item has been permanently removed.',
                confirmButtonColor: '#dc2626'
              });
            }
          })
          .catch(error => {
            const errorMsg = error.response?.data?.message || 'Failed to delete menu item.';
            Swal.fire({
              icon: 'error',
              title: 'Delete Failed',
              text: errorMsg,
              confirmButtonColor: '#dc2626'
            });
            console.error('Error deleting menu item:', error);
          });
      }
    });
  };

  const handleAddMenuItem = () => {
    Swal.fire({
      title: '<span style="color: #dc2626;">🍕 Add New Menu Item</span>',
      html: `
        <div style="text-align: left;">
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Item Name:</label>
          <input id="new-item-name" type="text" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" placeholder="Enter item name" />
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Description:</label>
          <textarea id="new-item-description" class="swal2-input" style="width: 100%; height: 80px; margin: 0 0 15px 0;" placeholder="Enter item description"></textarea>
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Category:</label>
          <select id="new-item-category" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;">
            <option value="">Select Category</option>
            <option value="Pizza">Pizza</option>
            <option value="Pasta">Pasta</option>
            <option value="Burger">Burger</option>
            <option value="Sandwich">Sandwich</option>
            <option value="Chowmeine">Chowmeine</option>
            <option value="Shawarma">Shawarma</option>
            <option value="Momos">Momos</option>
            <option value="Wings">Wings</option>
            <option value="Fry">Fry</option>
            <option value="Drinks">Drinks</option>
            <option value="Soup">Soup</option>
            <option value="Salad">Salad</option>
            <option value="Smoothie">Smoothie</option>
            <option value="Special Combo Offer">Special Combo Offer</option>
          </select>
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Price (BDT):</label>
          <input id="new-item-price" type="number" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" placeholder="0" min="0" step="1" />
          
          <label style="display: block; margin-bottom: 8px; font-weight: 600;">Image URL:</label>
          <input id="new-item-image" type="url" class="swal2-input" style="width: 100%; margin: 0 0 15px 0;" placeholder="https://..." />
          
          <div style="display: flex; align-items: center; margin-bottom: 15px;">
            <input id="new-item-available" type="checkbox" checked style="margin-right: 8px;" />
            <label for="new-item-available" style="font-weight: 600;">Available for order</label>
          </div>
        </div>
      `,
      width: 600,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: '➕ Add Menu Item',
      cancelButtonText: 'Cancel',
      preConfirm: () => {
        const name = document.getElementById('new-item-name').value;
        const description = document.getElementById('new-item-description').value;
        const category = document.getElementById('new-item-category').value;
        const price = document.getElementById('new-item-price').value;
        const image = document.getElementById('new-item-image').value;
        const isAvailable = document.getElementById('new-item-available').checked;

        if (!name || !category || !price) {
          Swal.showValidationMessage('Please fill all required fields');
          return false;
        }
        
        if (price <= 0) {
          Swal.showValidationMessage('Price must be greater than 0');
          return false;
        }

        return {
          name,
          description,
          category,
          price: parseInt(price),
          image,
          isAvailable
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const newItemData = result.value;
        
        // Show loading
        Swal.fire({
          title: 'Adding Menu Item...',
          html: 'Please wait while we add the new menu item',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        // Add new menu item
        axiosPublic.post('/menu', newItemData, {
          params: { email: user?.email }
        })
          .then(res => {
            if (res.data.success) {
              refetchMenu();
              Swal.fire({
                icon: 'success',
                title: 'Menu Item Added!',
                text: 'The new menu item has been successfully added.',
                confirmButtonColor: '#dc2626'
              });
            }
          })
          .catch(error => {
            const errorMsg = error.response?.data?.message || 'Failed to add menu item.';
            Swal.fire({
              icon: 'error',
              title: 'Add Failed',
              text: errorMsg,
              confirmButtonColor: '#dc2626'
            });
            console.error('Error adding menu item:', error);
          });
      }
    });
  };

  // Calculate statistics
  const totalUsers = users.length;
  const adminUsers = users.filter(u => u.role === 'admin').length;
  const regularUsers = users.filter(u => u.role !== 'admin').length;
  
  // Order statistics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'delivered').length;
  const totalRevenue = orders
    .filter(o => o.status === 'completed' || o.status === 'delivered')
    .reduce((sum, order) => sum + (order.total || 0), 0);

  if (loading || menuLoading) {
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
          <button 
            className={`nav-item ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <FaUtensils /> Menu Management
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
                  <FaShoppingBag />
                </div>
                <div className="stat-details">
                  <h3>Total Orders</h3>
                  <p className="stat-number">{totalOrders}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon customers">
                  <FaChartLine />
                </div>
                <div className="stat-details">
                  <h3>Pending Orders</h3>
                  <p className="stat-number">{pendingOrders}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon revenue">
                  <FaDollarSign />
                </div>
                <div className="stat-details">
                  <h3>Total Revenue</h3>
                  <p className="stat-number">৳{totalRevenue}</p>
                </div>
              </div>
            </div>

            <div className="welcome-card">
              <h2>Welcome to Admin Dashboard</h2>
              <p>Manage your pizza restaurant efficiently from this central hub.</p>
              <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div style={{ padding: '15px', background: '#fef3c7', borderRadius: '8px', borderLeft: '4px solid #fbbf24' }}>
                  <h4 style={{ margin: 0, color: '#92400e' }}>⏳ Pending</h4>
                  <p style={{ margin: '5px 0 0 0', fontSize: '1.5rem', fontWeight: '700', color: '#92400e' }}>{pendingOrders}</p>
                </div>
                <div style={{ padding: '15px', background: '#d1fae5', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                  <h4 style={{ margin: 0, color: '#065f46' }}>✅ Completed</h4>
                  <p style={{ margin: '5px 0 0 0', fontSize: '1.5rem', fontWeight: '700', color: '#065f46' }}>{completedOrders}</p>
                </div>
                <div style={{ padding: '15px', background: '#dbeafe', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
                  <h4 style={{ margin: 0, color: '#1e40af' }}>👥 Customers</h4>
                  <p style={{ margin: '5px 0 0 0', fontSize: '1.5rem', fontWeight: '700', color: '#1e40af' }}>{regularUsers}</p>
                </div>
                <div style={{ padding: '15px', background: '#fee2e2', borderRadius: '8px', borderLeft: '4px solid #ef4444' }}>
                  <h4 style={{ margin: 0, color: '#991b1b' }}>👑 Admins</h4>
                  <p style={{ margin: '5px 0 0 0', fontSize: '1.5rem', fontWeight: '700', color: '#991b1b' }}>{adminUsers}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="users-section">
            <div className="section-header">
              <div>
                <h2>All Users</h2>
                <span className="user-count">{totalUsers} users</span>
              </div>
              <button 
                className="add-admin-btn"
                onClick={handleAddAdminByEmail}
              >
                <FaUserShield /> Add New Admin
              </button>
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
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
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
                        <td>{order.items?.length || 0} items</td>
                        <td>৳{order.total}</td>
                        <td>
                          <span className={`status-badge ${order.status}`}>
                            {order.status === 'pending' && '⏳ Pending'}
                            {order.status === 'completed' && '✔️ Completed'}
                            {/* Fallback for old statuses */}
                            {!['pending', 'completed'].includes(order.status) && `${order.status}`}
                          </span>
                        </td>
                        <td>
                          {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'N/A'}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                            <button 
                              className="view-order-btn"
                              onClick={() => {
                                const customerInfo = order.customerInfo || {};
                                const statusConfig = {
                                  pending: { color: '#fef3c7', textColor: '#92400e', icon: '⏳', label: 'Pending' },
                                  completed: { color: '#d1fae5', textColor: '#065f46', icon: '✔️', label: 'Completed' }
                                };
                                const currentStatus = statusConfig[order.status] || { color: '#e5e7eb', textColor: '#6b7280', icon: '📋', label: order.status };
                                
                                Swal.fire({
                                  title: `
                                    <div style="display: flex; align-items: center; justify-content: center; gap: 12px; padding: 5px; background: linear-gradient(135deg, #dc2626, #991b1b); margin: -20px -20px 0 -20px; padding: 20px; border-radius: 8px 8px 0 0;">
                                      <span style="font-size: 2rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">🍕</span>
                                      <div style="text-align: left;">
                                        <div style="font-size: 1.1rem; font-weight: 700; color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">Order #${order.orderNumber}</div>
                                        <div style="font-size: 0.8rem; color: rgba(255,255,255,0.9); font-weight: 500; background: rgba(255,255,255,0.2); padding: 3px 10px; border-radius: 12px; display: inline-block; margin-top: 4px;">${currentStatus.icon} ${currentStatus.label}</div>
                                      </div>
                                    </div>
                                  `,
                                  html: `
                                    <style>
                                      .order-popup-content::-webkit-scrollbar {
                                        width: 6px;
                                      }
                                      .order-popup-content::-webkit-scrollbar-track {
                                        background: #f1f1f1;
                                        border-radius: 10px;
                                      }
                                      .order-popup-content::-webkit-scrollbar-thumb {
                                        background: #dc2626;
                                        border-radius: 10px;
                                      }
                                      .order-popup-content::-webkit-scrollbar-thumb:hover {
                                        background: #991b1b;
                                      }
                                      .item-card {
                                        transition: transform 0.2s ease, box-shadow 0.2s ease;
                                      }
                                      .item-card:hover {
                                        transform: translateX(3px);
                                        box-shadow: 0 3px 8px rgba(0,0,0,0.1) !important;
                                      }
                                    </style>
                                    <div class="order-popup-content" style="text-align: left; padding: 15px; max-height: 65vh; overflow-y: auto;">

                                      <!-- Customer Information -->
                                      <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 12px; border-radius: 10px; margin-bottom: 12px; border-left: 4px solid #fbbf24; box-shadow: 0 3px 10px rgba(251, 191, 36, 0.2);">
                                        <h3 style="margin: 0 0 10px 0; color: #92400e; font-size: 0.9rem; display: flex; align-items: center; gap: 6px; font-weight: 700;">
                                          <span style="font-size: 1.2rem; background: white; padding: 4px 8px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">👤</span> Customer Details
                                        </h3>
                                        <div style="display: grid; gap: 6px; font-size: 0.8rem;">
                                          <div style="display: flex; gap: 8px; padding: 6px; background: rgba(255,255,255,0.6); border-radius: 6px;">
                                            <span style="font-weight: 700; color: #92400e; min-width: 60px;">Name:</span>
                                            <span style="color: #374151; font-weight: 500;">${customerInfo.fullName || 'N/A'}</span>
                                          </div>
                                          <div style="display: flex; gap: 8px; padding: 6px; background: rgba(255,255,255,0.6); border-radius: 6px;">
                                            <span style="font-weight: 700; color: #92400e; min-width: 60px;">📞 Phone:</span>
                                            <span style="color: #374151; font-weight: 500;">${customerInfo.phoneNumber || 'N/A'}</span>
                                          </div>
                                          <div style="display: flex; gap: 8px; padding: 6px; background: rgba(255,255,255,0.6); border-radius: 6px;">
                                            <span style="font-weight: 700; color: #92400e; min-width: 60px;">📍 Address:</span>
                                            <span style="color: #374151; font-weight: 500;">${customerInfo.fullAddress || 'N/A'}</span>
                                          </div>
                                          ${customerInfo.specialInstructions ? `
                                            <div style="display: flex; gap: 8px; margin-top: 4px; padding: 8px; background: rgba(251, 191, 36, 0.2); border-radius: 6px; border: 1px dashed #fbbf24;">
                                              <span style="font-weight: 700; color: #92400e; min-width: 60px;">📝 Notes:</span>
                                              <span style="color: #374151; font-style: italic; font-weight: 500;">${customerInfo.specialInstructions}</span>
                                            </div>
                                          ` : ''}
                                        </div>
                                      </div>

                                      <!-- Order Items -->
                                      <div style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); padding: 12px; border-radius: 10px; margin-bottom: 12px; border-left: 4px solid #3b82f6; box-shadow: 0 3px 10px rgba(59, 130, 246, 0.2);">
                                        <h3 style="margin: 0 0 10px 0; color: #1e40af; font-size: 0.9rem; display: flex; align-items: center; gap: 6px; font-weight: 700;">
                                          <span style="font-size: 1.2rem; background: white; padding: 4px 8px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">🍕</span> Order Items
                                        </h3>
                                        <div style="display: grid; gap: 6px; max-height: 180px; overflow-y: auto; padding-right: 5px;">
                                          ${order.items?.map((item, idx) => `
                                            <div class="item-card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: white; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.08); border-left: 3px solid #3b82f6;">
                                              <div style="flex: 1;">
                                                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
                                                  <span style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 700;">#${idx + 1}</span>
                                                  <span style="font-weight: 700; color: #1e40af; font-size: 0.85rem;">
                                                    ${item.name}
                                                  </span>
                                                  ${item.size ? `<span style="background: #e0e7ff; color: #4338ca; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 600;">${item.size}</span>` : ''}
                                                </div>
                                                <div style="color: #6b7280; font-size: 0.75rem; display: flex; align-items: center; gap: 4px;">
                                                  <span style="background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-weight: 600;">Qty: ${item.quantity}</span>
                                                  <span style="color: #9ca3af;">×</span>
                                                  <span style="font-weight: 600;">৳${item.price}</span>
                                                </div>
                                              </div>
                                              <div style="font-weight: 700; color: #dc2626; font-size: 0.95rem; background: linear-gradient(135deg, #fee2e2, #fecaca); padding: 6px 12px; border-radius: 8px; box-shadow: 0 2px 4px rgba(220, 38, 38, 0.2);">
                                                ৳${item.price * item.quantity}
                                              </div>
                                            </div>
                                          `).join('') || '<p style="color: #6b7280; text-align: center; font-size: 0.85rem; padding: 20px;">No items</p>'}
                                        </div>
                                      </div>

                                      <!-- Total Amount -->
                                      <div style="background: linear-gradient(135deg, #dc2626, #991b1b); padding: 14px 16px; border-radius: 12px; box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4); position: relative; overflow: hidden;">
                                        <div style="position: absolute; top: -20px; right: -20px; width: 80px; height: 80px; background: rgba(255,255,255,0.1); border-radius: 50%; filter: blur(20px);"></div>
                                        <div style="position: relative; display: flex; justify-content: space-between; align-items: center;">
                                          <div style="display: flex; align-items: center; gap: 8px;">
                                            <span style="font-size: 1.5rem; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">💰</span>
                                            <span style="color: white; font-weight: 700; font-size: 1rem; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">Total Amount</span>
                                          </div>
                                          <span style="color: white; font-weight: 800; font-size: 1.4rem; text-shadow: 0 2px 8px rgba(0,0,0,0.3); background: rgba(255,255,255,0.2); padding: 6px 16px; border-radius: 10px;">৳${order.total || 0}</span>
                                        </div>
                                      </div>

                                      <!-- Order Date -->
                                      <div style="text-align: center; margin-top: 12px; padding: 10px; background: linear-gradient(135deg, #f3f4f6, #e5e7eb); border-radius: 8px;">
                                        <p style="margin: 0; color: #374151; font-size: 0.8rem; font-weight: 600;">
                                          📅 ${order.orderDate ? new Date(order.orderDate).toLocaleString('en-US', { 
                                            month: 'short', 
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                          }) : 'N/A'}
                                        </p>
                                      </div>
                                    </div>
                                  `,
                                  width: 550,
                                  confirmButtonColor: '#dc2626',
                                  confirmButtonText: '✓ Close',
                                  showClass: {
                                    popup: 'animate__animated animate__fadeInDown animate__faster'
                                  },
                                  customClass: {
                                    popup: 'order-details-popup',
                                    title: 'order-details-title',
                                    confirmButton: 'order-confirm-btn'
                                  },
                                  didOpen: () => {
                                    const style = document.createElement('style');
                                    style.innerHTML = `
                                      .order-details-popup {
                                        border-radius: 12px !important;
                                        overflow: hidden !important;
                                      }
                                      .order-details-title {
                                        padding: 0 !important;
                                        margin: 0 !important;
                                      }
                                      .order-confirm-btn {
                                        font-weight: 700 !important;
                                        padding: 12px 32px !important;
                                        border-radius: 8px !important;
                                        font-size: 0.95rem !important;
                                        box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3) !important;
                                        transition: all 0.3s ease !important;
                                      }
                                      .order-confirm-btn:hover {
                                        transform: translateY(-2px) !important;
                                        box-shadow: 0 6px 16px rgba(220, 38, 38, 0.4) !important;
                                      }
                                    `;
                                    document.head.appendChild(style);
                                  }
                                });
                              }}
                            >
                              <FaEye /> View
                            </button>
                            <button 
                              className="make-admin-btn"
                              style={{ 
                                background: order.status === 'completed' 
                                  ? 'linear-gradient(135deg, #9ca3af, #6b7280)' 
                                  : 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
                                minWidth: '120px',
                                cursor: order.status === 'completed' ? 'not-allowed' : 'pointer',
                                opacity: order.status === 'completed' ? 0.6 : 1
                              }}
                              onClick={() => handleUpdateOrderStatus(order._id, order.status, order.orderNumber)}
                              disabled={order.status === 'completed'}
                              title={order.status === 'completed' ? 'Completed orders cannot be updated' : 'Update order status'}
                            >
                              {order.status === 'completed' ? '🔒 Locked' : '🔄 Update Status'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Menu Management Tab */}
        {activeTab === 'menu' && (
          <div className="menu-section">
            <div className="section-header">
              <div>
                <h2>Menu Management</h2>
                <span className="user-count">{menu.length} items</span>
              </div>
              <button 
                className="add-admin-btn"
                onClick={handleAddMenuItem}
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaPlus /> Add New Item
              </button>
            </div>

            {menuLoading ? (
              <div className="flex justify-center items-center py-8">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-red-200 border-t-red-600 rounded-full animate-spin"></div>
                </div>
              </div>
            ) : menu.length === 0 ? (
              <div className="coming-soon">
                <FaUtensils className="coming-soon-icon" />
                <h3>No Menu Items</h3>
                <p>Add menu items to start building your restaurant menu.</p>
              </div>
            ) : (
              <div className="menu-categories-container">
                {(() => {
                  // Group menu items by category
                  const groupedMenu = menu.reduce((acc, item) => {
                    const category = item.category || 'Uncategorized';
                    if (!acc[category]) {
                      acc[category] = [];
                    }
                    acc[category].push(item);
                    return acc;
                  }, {});

                  // Get categories in a specific order
                  const categoryOrder = [
                    'Special Combo Offer',
                    'Pizza', 
                    'Pasta',
                    'Burger',
                    'Sandwich',
                    'Chowmeine',
                    'Shawarma',
                    'Momos',
                    'Wings',
                    'Lollipop',
                    'Fry',
                    'Nachos',
                    'Meat Box',
                    'Salad',
                    'Soup',
                    'Smoothie',
                    'Drinks',
                    'Combo Offer',
                    'Uncategorized'
                  ];

                  const sortedCategories = categoryOrder.filter(cat => groupedMenu[cat]);
                  // Add any categories not in the predefined order
                  Object.keys(groupedMenu).forEach(cat => {
                    if (!categoryOrder.includes(cat)) {
                      sortedCategories.push(cat);
                    }
                  });

                  return sortedCategories.map((category, categoryIndex) => (
                    <div key={category} className="category-section-admin" style={{ marginBottom: '40px' }}>
                      {/* Category Header */}
                      <div style={{
                        background: category === 'Special Combo Offer' 
                          ? 'linear-gradient(135deg, #dc2626, #991b1b)' 
                          : 'linear-gradient(135deg, #374151, #1f2937)',
                        padding: '15px 20px',
                        borderRadius: '12px 12px 0 0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ 
                            fontSize: '1.5rem',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                          }}>
                            {category === 'Pizza' && '🍕'}
                            {category === 'Pasta' && '🍝'}
                            {category === 'Burger' && '🍔'}
                            {category === 'Sandwich' && '🥪'}
                            {category === 'Chowmeine' && '🍜'}
                            {category === 'Shawarma' && '🌯'}
                            {category === 'Momos' && '🥟'}
                            {category === 'Wings' && '🍗'}
                            {category === 'Fry' && '🍟'}
                            {category === 'Drinks' && '🥤'}
                            {category === 'Soup' && '🍲'}
                            {category === 'Salad' && '🥗'}
                            {category === 'Smoothie' && '🥤'}
                            {category === 'Special Combo Offer' && '🎯'}
                            {!['Pizza', 'Pasta', 'Burger', 'Sandwich', 'Chowmeine', 'Shawarma', 'Momos', 'Wings', 'Fry', 'Drinks', 'Soup', 'Salad', 'Smoothie', 'Special Combo Offer'].includes(category) && '🍽️'}
                          </span>
                          <div>
                            <h3 style={{ 
                              margin: 0, 
                              color: 'white', 
                              fontSize: '1.3rem', 
                              fontWeight: '700',
                              textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                            }}>
                              {category}
                            </h3>
                            <p style={{ 
                              margin: 0, 
                              color: 'rgba(255,255,255,0.8)', 
                              fontSize: '0.9rem',
                              fontWeight: '500'
                            }}>
                              {groupedMenu[category].length} item{groupedMenu[category].length !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </div>
                        {category === 'Special Combo Offer' && (
                          <div style={{
                            background: 'rgba(255,255,255,0.2)',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            color: 'white',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            textTransform: 'uppercase'
                          }}>
                            Featured
                          </div>
                        )}
                      </div>

                      {/* Category Items Table */}
                      <div className="users-table-container" style={{ borderRadius: '0 0 12px 12px', overflow: 'hidden' }}>
                        <table className="users-table" style={{ marginBottom: 0 }}>
                          <thead style={{ background: '#f8fafc' }}>
                            <tr>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>#</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Image</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Name</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Price</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Description</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Status</th>
                              <th style={{ background: '#f8fafc', color: '#374151' }}>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {groupedMenu[category].map((item, index) => (
                              <tr key={item._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                <td style={{ background: 'white' }}>{index + 1}</td>
                                <td style={{ background: 'white' }}>
                                  <img 
                                    src={item.image || 'https://via.placeholder.com/60x60?text=🍕'} 
                                    alt={item.name}
                                    style={{
                                      width: '60px',
                                      height: '60px',
                                      objectFit: 'cover',
                                      borderRadius: '8px',
                                      border: '2px solid #f3f4f6'
                                    }}
                                  />
                                </td>
                                <td style={{ fontWeight: '600', color: '#374151', background: 'white' }}>{item.name}</td>
                                <td style={{ fontWeight: '700', color: '#dc2626', background: 'white' }}>
                                  {category === 'Special Combo Offer' ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                      <span style={{ fontSize: '1rem', fontWeight: '700' }}>৳{item.discountedPrice || item.price}</span>
                                      {item.originalPrice && item.originalPrice !== item.discountedPrice && (
                                        <span style={{ 
                                          fontSize: '0.8rem', 
                                          color: '#9ca3af', 
                                          textDecoration: 'line-through',
                                          fontWeight: '500'
                                        }}>
                                          ৳{item.originalPrice}
                                        </span>
                                      )}
                                    </div>
                                  ) : item.prices ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                                      {Object.entries(item.prices).map(([size, price], idx) => (
                                        <span key={size} style={{ 
                                          fontSize: idx === 0 ? '1rem' : '0.85rem', 
                                          color: idx === 0 ? '#dc2626' : '#6b7280',
                                          fontWeight: idx === 0 ? '700' : '600'
                                        }}>
                                          {size}: ৳{price}
                                        </span>
                                      ))}
                                    </div>
                                  ) : (
                                    `৳${item.price || 'N/A'}`
                                  )}
                                </td>
                                <td style={{ 
                                  maxWidth: '250px', 
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  color: '#6b7280',
                                  background: 'white'
                                }}>
                                  {item.description ? (
                                    item.description
                                  ) : (
                                    <span style={{ 
                                      color: '#d1d5db', 
                                      fontStyle: 'italic',
                                      fontSize: '0.85rem'
                                    }}>
                                      No description
                                    </span>
                                  )}
                                </td>
                                <td style={{ background: 'white' }}>
                                  <span className={`status-badge ${item.isAvailable !== false ? 'completed' : 'pending'}`}>
                                    {item.isAvailable !== false ? '✅ Available' : '❌ Unavailable'}
                                  </span>
                                </td>
                                <td style={{ background: 'white' }}>
                                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                    <button 
                                      className="make-admin-btn"
                                      onClick={() => handleEditMenuItem(item)}
                                      style={{ 
                                        background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                        minWidth: '70px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '0.85rem'
                                      }}
                                    >
                                      <FaEdit /> Edit
                                    </button>
                                    <button 
                                      className="remove-admin-btn"
                                      onClick={() => handleDeleteMenuItem(item)}
                                      style={{ 
                                        minWidth: '70px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '0.85rem'
                                      }}
                                    >
                                      <FaTrash /> Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
