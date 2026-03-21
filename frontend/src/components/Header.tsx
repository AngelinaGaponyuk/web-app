import * as React from 'react';
import { Link, useHistory } from 'react-router-dom';
import { getUser, logout } from '../service/auth';
import './Header.css';

const Header: React.FC<{ variant?: 'home' | 'other' }> = ({ variant = 'other' }) => {
    const [auth, setAuth] = React.useState(false);
    const [user, setUser] = React.useState<any>(null);
    const history = useHistory();

    React.useEffect(() => {
        getUser()
            .then((data) => {
                setUser(data);
                setAuth(true);
            })
            .catch(() => {
                setAuth(false);
            });
    }, []);

    const handleLogout = () => {
        logout();
        setAuth(false);
        history.push('/');
    };

    const headerClass = variant === 'home' ? 'header_main home' : 'header_main other';

    return (
        <header className={headerClass}>
            <div className="container">
                <div className="header_content">
                    <div className="menu">
                        <ul className="menu_list">
                            <li className="menu_list-item">
                                <Link className="menu_list-item_a" to="/project">О проекте</Link>
                            </li>
                            <li className="menu_list-item">
                                <Link className="menu_list-item_a" to="/application">Область применения</Link>
                            </li>
                            <li className="menu_list-item">
                                <Link className="menu_list-item_a" to="/order">Оформить заказ</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="login">
                        {auth ? (
                            <div className="user_info">
                                <a href="/account" className="username">{user?.username}</a>
                                <button className="logout_btn" onClick={handleLogout}>Выйти</button>
                            </div>
                        ) : (
                            <Link className="login_icon" to="/signin">Войти</Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;