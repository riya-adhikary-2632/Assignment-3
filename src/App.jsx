import { useState } from 'react';
import './App.css';

const emptyForm = {
  name: '',
  empId: '',
  department: '',
  gender: '',
  phone: '',
  localAddress: '',
  permanentAddress: '',
};

const initialEmployees = [
  {
    id: 1,
    name: 'Subhajit Mondal',
    empId: 'FRM-101',
    department: 'Crop & Soil Management',
    gender: 'Male',
    phone: '9830112233',
    localAddress: 'Village Krishnapur, Nadia, WB',
    permanentAddress: 'Village Krishnapur, Nadia, WB',
  },
  {
    id: 2,
    name: 'Mousumi Chatterjee',
    empId: 'FRM-102',
    department: 'Dairy & Livestock',
    gender: 'Female',
    phone: '9830445566',
    localAddress: 'Barasat Station Rd, North 24 Parganas, WB',
    permanentAddress: 'Burdwan Town, Purba Bardhaman, WB',
  },
  {
    id: 3,
    name: 'Debashis Roy',
    empId: 'FRM-103',
    department: 'Irrigation & Machinery',
    gender: 'Male',
    phone: '9874118899',
    localAddress: 'Joka Farm Colony, South 24 Parganas, WB',
    permanentAddress: 'Midnapore Sadar, Paschim Medinipur, WB',
  },
];

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [statusMessage, setStatusMessage] = useState('');

  // Dynamic departments list for filter dropdown
  const departments = [
    'All',
    ...new Set(employees.map((emp) => emp.department).filter(Boolean)),
  ];

  // Handle input change events
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add or Update employee on form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.empId.trim() ||
      !formData.department.trim() ||
      !formData.gender.trim() ||
      !formData.phone.trim() ||
      !formData.localAddress.trim() ||
      !formData.permanentAddress.trim()
    ) {
      setStatusMessage('Please fill out all required employee fields.');
      return;
    }

    if (editingId !== null) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingId ? { ...emp, ...formData } : emp
        )
      );
      setStatusMessage(`Updated details for ${formData.name}.`);
      setEditingId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
      };
      setEmployees((prev) => [newEmployee, ...prev]);
      setStatusMessage(`Added ${formData.name} to the farm directory.`);
    }

    setFormData(emptyForm);
  };

  // Load selected employee into form for editing
  const handleEdit = (employee) => {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      empId: employee.empId,
      department: employee.department,
      gender: employee.gender,
      phone: employee.phone,
      localAddress: employee.localAddress,
      permanentAddress: employee.permanentAddress,
    });
    setStatusMessage(`Editing ${employee.name} (${employee.empId})...`);
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setStatusMessage('Edit cancelled.');
  };

  // Delete employee by id
  const handleDelete = (id, name) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setFormData(emptyForm);
    }
    setStatusMessage(`Removed ${name} from the directory.`);
  };

  // Search + Department filter
  const filteredEmployees = employees.filter((emp) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.empId.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      emp.phone.toLowerCase().includes(query) ||
      emp.localAddress.toLowerCase().includes(query) ||
      emp.permanentAddress.toLowerCase().includes(query);

    const matchesDepartment =
      selectedDept === 'All' || emp.department === selectedDept;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="directory-app">
      <header className="directory-header">
        <h1>Farm Employee Directory</h1>
        <p>Manage farm staff records, department filters, and live search</p>
      </header>

      <main className="directory-main">
        {/* Status Banner (Conditional Rendering) */}
        {statusMessage && (
          <div className="status-banner">
            <span>{statusMessage}</span>
            <button
              type="button"
              className="dismiss-btn"
              onClick={() => setStatusMessage('')}
            >
              ✕
            </button>
          </div>
        )}

        {/* Add / Edit Employee Form */}
        <section className="form-card">
          <h2>{editingId !== null ? 'Edit Employee Details' : 'Add New Employee'}</h2>
          <form onSubmit={handleSubmit} className="employee-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="empId">Employee ID</label>
              <input
                id="empId"
                name="empId"
                type="text"
                placeholder="e.g., FRM-104"
                value={formData.empId}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="department">Department Name</label>
              <input
                id="department"
                name="department"
                type="text"
                placeholder="e.g., Dairy & Livestock"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="e.g., 9830000000"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="localAddress">Local Address</label>
              <input
                id="localAddress"
                name="localAddress"
                type="text"
                placeholder="Current / farm site address"
                value={formData.localAddress}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="permanentAddress">Permanent Address</label>
              <input
                id="permanentAddress"
                name="permanentAddress"
                type="text"
                placeholder="Home / permanent address"
                value={formData.permanentAddress}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions full-width">
              <button type="submit" className="btn-primary">
                {editingId !== null ? 'Update Employee' : 'Add Employee'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Search, Department Filter & Employee Count */}
        <section className="toolbar-card">
          <div className="search-box">
            <label htmlFor="search">Search Employee</label>
            <input
              id="search"
              type="text"
              placeholder="Search by name, ID, department, phone, or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-box">
            <label htmlFor="deptFilter">Department Filter</label>
            <select
              id="deptFilter"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="count-box">
            <span>Showing: <strong>{filteredEmployees.length}</strong></span>
            <span>Total Staff: <strong>{employees.length}</strong></span>
          </div>
        </section>

        {/* Employee Cards / Conditional Empty State */}
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <p>No matching employees found.</p>
            {(searchTerm || selectedDept !== 'All') && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDept('All');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <section className="employee-grid">
            {filteredEmployees.map((emp) => (
              <article key={emp.id} className="employee-card">
                <div className="card-top">
                  <div>
                    <h3>{emp.name}</h3>
                    <span className="emp-id">{emp.empId}</span>
                  </div>
                  <span className="dept-tag">{emp.department}</span>
                </div>

                <div className="card-details">
                  <p><strong>Gender:</strong> {emp.gender}</p>
                  <p><strong>Phone:</strong> {emp.phone}</p>
                  <p><strong>Local Address:</strong> {emp.localAddress}</p>
                  <p><strong>Permanent Address:</strong> {emp.permanentAddress}</p>
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-edit"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => handleDelete(emp.id, emp.name)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;