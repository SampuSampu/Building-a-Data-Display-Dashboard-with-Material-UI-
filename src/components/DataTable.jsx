import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  Chip,
  Box
} from '@mui/material';

const DataTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [orderBy, setOrderBy] = useState('name');
  const [order, setOrder] = useState('asc');

  const users = [
    { id: 1, name: 'Ignacio, Marcus Ace F.', email: 'ignacio.ma.bsinfotech@gmail.com', role: 'Student', status: 'Active', joinDate: '2023-08-012' },
    { id: 2, name: 'Alice Johnson', email: 'alice@university.com', role: 'Student', status: 'Active', joinDate: '2023-08-15' },
    { id: 3, name: 'Bob Smith', email: 'bob@university.com', role: 'Student', status: 'Active', joinDate: '2023-09-20' },
    { id: 4, name: 'Carol Davis', email: 'carol@university.com', role: 'Tutor', status: 'Active', joinDate: '2023-07-10' },
    { id: 5, name: 'David Wilson', email: 'david@university.com', role: 'Student', status: 'Inactive', joinDate: '2023-08-05' },
    { id: 6, name: 'Eva Brown', email: 'eva@university.com', role: 'Professor', status: 'Active', joinDate: '2023-06-12' },
    { id: 7, name: 'Frank Miller', email: 'frank@university.com', role: 'Student', status: 'Active', joinDate: '2023-09-18' },
    { id: 8, name: 'Grace Lee', email: 'grace@university.com', role: 'TA', status: 'Active', joinDate: '2023-07-22' },
  ];

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const sortedUsers = [...users].sort((a, b) => {
    if (order === 'asc') {
      return a[orderBy] < b[orderBy] ? -1 : 1;
    } else {
      return a[orderBy] > b[orderBy] ? -1 : 1;
    }
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedUsers = sortedUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const getRoleColor = (role) => {
    switch (role) {
      case 'Student': return 'primary';
      case 'Professor': return 'secondary';
      case 'TA': return 'warning';
      case 'Tutor': return 'info';
      default: return 'default';
    }
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer>
        <Table stickyHeader aria-label="student management table">
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'joinDate'}
                  direction={orderBy === 'joinDate' ? order : 'asc'}
                  onClick={() => handleSort('joinDate')}
                >
                  Join Date
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedUsers.map((user) => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Box sx={{ fontWeight: user.name === 'Marcus Ace' ? 'bold' : 'normal' }}>
                    {user.name}
                  </Box>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip 
                    label={user.role} 
                    size="small" 
                    color={getRoleColor(user.role)}
                  />
                </TableCell>
                <TableCell>
                  <Chip 
                    label={user.status} 
                    size="small" 
                    color={user.status === 'Active' ? 'success' : 'default'}
                  />
                </TableCell>
                <TableCell>{user.joinDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={users.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};

export default DataTable;