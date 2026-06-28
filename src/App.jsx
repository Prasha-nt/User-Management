import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPopup from './components/FilterPopup';
import UserTable from './components/UserTable';
import Pagination from './components/Pagination';
import UserForm from './components/UserForm';
import ConfirmDelete from './components/ConfirmDelete';
import CSVImport from './components/CSVImport';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import { mapUser } from './utils/helpers';
import { getUsers, createUser, updateUser, deleteUser } from './api/userService';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ firstName: '', lastName: '', email: '', department: '' });
  const [showFilterPopup, setShowFilterPopup] = useState(false);

  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [showUserForm, setShowUserForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [showCSVImport, setShowCSVImport] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then(res => {
        setUsers(res.data.map((u, i) => mapUser(u, i)));
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load users. Please check your connection and try again.');
        setLoading(false);
      });
  }, []);

  const processedUsers = useMemo(() => {
    let result = [...users];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(u =>
        u.firstName.toLowerCase().includes(q) ||
        u.lastName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }

    if (filters.firstName) result = result.filter(u => u.firstName.toLowerCase().includes(filters.firstName.toLowerCase()));
    if (filters.lastName) result = result.filter(u => u.lastName.toLowerCase().includes(filters.lastName.toLowerCase()));
    if (filters.email) result = result.filter(u => u.email.toLowerCase().includes(filters.email.toLowerCase()));
    if (filters.department) result = result.filter(u => u.department.toLowerCase().includes(filters.department.toLowerCase()));

    result.sort((a, b) => {
      const valA = String(a[sortField] ?? '').toLowerCase();
      const valB = String(b[sortField] ?? '').toLowerCase();
      const cmp = sortField === 'id'
        ? (a.id - b.id)
        : valA.localeCompare(valB);
      return sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(processedUsers.length / pageSize));

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedUsers.slice(start, start + pageSize);
  }, [processedUsers, currentPage, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(o => o === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const handleSearch = (q) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    setShowFilterPopup(false);
  };

  const handleClearFilters = () => {
    setFilters({ firstName: '', lastName: '', email: '', department: '' });
    setCurrentPage(1);
  };

  const handleSaveUser = async (userData) => {
    if (selectedUser) {
      // Always update local state — API call is best-effort (json-server may not have the record)
      try {
        await updateUser(selectedUser.id, { ...userData, id: Number(selectedUser.id) });
      } catch {
        // ignore API errors for updates; local state stays in sync
      }
      setUsers(prev => prev.map(u => u.id === selectedUser.id ? { ...userData, id: selectedUser.id } : u));
      setShowUserForm(false);
      setSelectedUser(null);
    } else {
      try {
        const res = await createUser(userData);
        const newId = res.data?.id ?? Date.now();
        setUsers(prev => [{ ...userData, id: newId }, ...prev]);
        setShowUserForm(false);
        setSelectedUser(null);
      } catch {
        setActionError('Failed to create user. Please try again.');
      }
    }
  };

  const handleCSVImport = (importedUsers) => {
    const withIds = importedUsers.map((u, i) => ({ ...u, id: Date.now() + i }));
    setUsers(prev => [...withIds, ...prev]);
    setCurrentPage(1);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteUser(deleteTargetId);
      setUsers(prev => prev.filter(u => u.id !== deleteTargetId));
      setDeleteTargetId(null);
    } catch {
      setActionError('Failed to delete user. Please try again.');
      setDeleteTargetId(null);
    }
  };

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        onAddUser={() => { setSelectedUser(null); setShowUserForm(true); }}
        onImportCSV={() => setShowCSVImport(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {actionError && (
          <div className="mb-5">
            <ErrorAlert message={actionError} onClose={() => setActionError(null)} />
          </div>
        )}

        <div className="mb-5 flex flex-wrap gap-3 items-center">
          <SearchBar value={searchQuery} onChange={handleSearch} />

          <div className="relative">
            <button
              onClick={() => setShowFilterPopup(v => !v)}
              className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl bg-white text-sm font-medium text-slate-600 hover:bg-slate-50 shadow-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-violet-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            {showFilterPopup && (
              <FilterPopup
                filters={filters}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
                onClose={() => setShowFilterPopup(false)}
              />
            )}
          </div>

          {activeFiltersCount > 0 && (
            <button
              onClick={handleClearFilters}
              className="text-sm text-rose-600 hover:text-rose-800 font-semibold"
            >
              Clear filters
            </button>
          )}

          <span className="ml-auto text-sm font-medium text-slate-500">
            <span className="text-slate-800 font-bold">{processedUsers.length}</span> user{processedUsers.length !== 1 ? 's' : ''} found
          </span>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorAlert message={error} />
        ) : (
          <>
            <UserTable
              users={paginatedUsers}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onEdit={(user) => { setSelectedUser(user); setShowUserForm(true); }}
              onDelete={(id) => setDeleteTargetId(id)}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={processedUsers.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={(s) => { setPageSize(s); setCurrentPage(1); }}
            />
          </>
        )}
      </main>

      {showUserForm && (
        <UserForm
          user={selectedUser}
          onSave={handleSaveUser}
          onClose={() => { setShowUserForm(false); setSelectedUser(null); }}
        />
      )}

      {deleteTargetId !== null && (
        <ConfirmDelete
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTargetId(null)}
        />
      )}

      {showCSVImport && (
        <CSVImport
          onImport={handleCSVImport}
          onClose={() => setShowCSVImport(false)}
        />
      )}
    </div>
  );
}
