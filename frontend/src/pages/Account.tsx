import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getUser } from '../service/auth';
import { fetchUserApplications } from '../service/api';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import '../App.css';

interface Column {
  id: 'id' | 'status' | 'created_at';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: any) => string;
}

const columns: readonly Column[] = [
  { id: 'id', label: '№', minWidth: 50 },
  {
    id: 'status',
    label: 'Статус заявки',
    minWidth: 170,
    format: (value: string) => value === 'under consideration' ? 'Заявка на рассмотрении' : value,
  },
  {
    id: 'created_at',
    label: 'Дата отправки',
    minWidth: 170,
    format: (value: string) => new Date(value).toLocaleDateString(),
  },
];

const Account: React.FC = () => {
    const [user, setUser] = React.useState<any>(null);
    const [applications, setApplications] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    React.useEffect(() => {
        getUser()
            .then((data) => {
                setUser(data);
                // Fetch applications for this user
                return fetchUserApplications(data.id);
            })
            .then((apps: any[]) => {
                setApplications(apps);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    if (loading) {
        return <div>Загрузка...</div>;
    }

    if (!user) {
        // Redirect to signin? We'll just show a message
        return (
            <div>
                <Header variant="other" />
                <div className="container">
                    <p>Пожалуйста, войдите в систему, чтобы просмотреть свою учетную запись.</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div>
            <div className="header_other">
                <Header variant="other" />
            </div>
            <div className="second_screen-project">
                <div className="container">
                    <p className="text_main text_main-link">
                        <a className="link_main" href="/">Главная</a> / <a className="link_yellow" href="/account">Аккаунт</a>
                    </p>
                    <h2 className="title_main">Личный кабинет</h2>
                    <p className="text_main text_main-account">Добро пожаловать, {user.username}!</p>
                    <h3>История заявок</h3>
                    {applications.length === 0 ? (
                        <p className="text_main text_main-histoty">У вас пока нет заявок.</p>
                    ) : (
                        <Paper sx={{ width: '100%', overflow: 'hidden', mt: 2 }}>
                            <TableContainer sx={{ maxHeight: 440 }}>
                                <Table stickyHeader aria-label="sticky table">
                                    <TableHead>
                                        <TableRow>
                                            {columns.map((column) => (
                                                <TableCell
                                                    key={column.id}
                                                    align={column.align}
                                                    style={{ minWidth: column.minWidth }}
                                                >
                                                    {column.label}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {applications
                                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                            .map((app) => {
                                                return (
                                                    <TableRow hover role="checkbox" tabIndex={-1} key={app.id}>
                                                        {columns.map((column) => {
                                                            const value = app[column.id];
                                                            return (
                                                                <TableCell key={column.id} align={column.align}>
                                                                    {column.format
                                                                        ? column.format(value)
                                                                        : value}
                                                                </TableCell>
                                                            );
                                                        })}
                                                    </TableRow>
                                                );
                                            })}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <TablePagination
                                rowsPerPageOptions={[10, 25, 100]}
                                component="div"
                                count={applications.length}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                            />
                        </Paper>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Account;