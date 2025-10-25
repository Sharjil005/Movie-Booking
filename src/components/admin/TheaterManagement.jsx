import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const TheaterManagement = () => {
  const [theaters, setTheaters] = useState([
    {
      id: 1,
      name: "CineMax Downtown",
      address: "123 Main Street, Downtown",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      phone: "(555) 123-4567",
      email: "downtown@cinemax.com",
      capacity: 250,
      screens: 8,
      amenities: ["IMAX", "Dolby Atmos", "Reclining Seats", "Premium Concessions"],
      status: "active",
      rating: 4.5
    },
    {
      id: 2,
      name: "Starlight Cinema",
      address: "456 Oak Avenue, Midtown",
      city: "New York",
      state: "NY",
      zipCode: "10018",
      phone: "(555) 234-5678",
      email: "midtown@starlight.com",
      capacity: 180,
      screens: 6,
      amenities: ["Premium Seating", "Full Bar", "Gourmet Concessions", "VIP Lounge"],
      status: "active",
      rating: 4.3
    },
    {
      id: 3,
      name: "Metro Multiplex",
      address: "789 Broadway, Theater District",
      city: "New York",
      state: "NY",
      zipCode: "10036",
      phone: "(555) 345-6789",
      email: "metro@multiplex.com",
      capacity: 320,
      screens: 12,
      amenities: ["4DX", "VIP Lounges", "Valet Parking", "Premium Dining"],
      status: "active",
      rating: 4.7
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTheater, setEditingTheater] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTheaters = theaters.filter(theater =>
    theater.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    theater.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    theater.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteTheater = (theaterId) => {
    if (window.confirm('Are you sure you want to delete this theater?')) {
      setTheaters(theaters.filter(theater => theater.id !== theaterId));
    }
  };

  const handleEditTheater = (theater) => {
    setEditingTheater(theater);
    setShowAddModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Theater Management</h2>
          <p className="text-gray-600">Manage your theater locations</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Icon name="Plus" size={16} className="mr-2" />
          Add Theater
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search theaters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-gray-900 bg-white"
            style={{ color: '#1A1A1A' }}
          />
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="maintenance">Maintenance</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Theaters Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTheaters.map((theater) => (
          <div key={theater.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{theater.name}</h3>
                  <p className="text-sm text-gray-600">{theater.address}</p>
                  <p className="text-sm text-gray-500">{theater.city}, {theater.state} {theater.zipCode}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(theater.status)}`}>
                  {theater.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Icon name="Phone" size={16} className="mr-2" />
                  <span>{theater.phone}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Icon name="Mail" size={16} className="mr-2" />
                  <span>{theater.email}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Icon name="Users" size={16} className="mr-2" />
                  <span>{theater.capacity} seats, {theater.screens} screens</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Icon name="Star" size={16} className="mr-2" />
                  <span>{theater.rating}/5.0 rating</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Amenities</h4>
                <div className="flex flex-wrap gap-1">
                  {theater.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditTheater(theater)}
                >
                  <Icon name="Edit" size={16} className="mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteTheater(theater.id)}
                  className="text-red-600 hover:text-red-700 hover:border-red-300"
                >
                  <Icon name="Trash2" size={16} className="mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Theater Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingTheater ? 'Edit Theater' : 'Add New Theater'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingTheater(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Theater Name</label>
                <input
                  type="text"
                  defaultValue={editingTheater?.name || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Enter theater name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <input
                  type="text"
                  defaultValue={editingTheater?.address || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Enter full address"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    defaultValue={editingTheater?.city || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <input
                    type="text"
                    defaultValue={editingTheater?.state || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="State"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
                  <input
                    type="text"
                    defaultValue={editingTheater?.zipCode || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Zip Code"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue={editingTheater?.phone || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={editingTheater?.email || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="theater@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                  <input
                    type="number"
                    defaultValue={editingTheater?.capacity || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="250"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Screens</label>
                  <input
                    type="number"
                    defaultValue={editingTheater?.screens || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="8"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    defaultValue={editingTheater?.rating || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="4.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amenities (comma-separated)</label>
                <input
                  type="text"
                  defaultValue={editingTheater?.amenities?.join(', ') || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="IMAX, Dolby Atmos, Reclining Seats"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  defaultValue={editingTheater?.status || 'active'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingTheater(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {editingTheater ? 'Update Theater' : 'Add Theater'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TheaterManagement;

