import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, useHistory } from 'react-router-dom';
import { login } from '../service/auth';
import '../App.css';

const SignIn: React.FC = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const history = useHistory();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = new FormData();
        payload.append('username', username);
        payload.append('password', password);
        login(payload)
            .then(() => {
                // Redirect to account page after successful login
                history.push('/account');
            })
            .catch((err) => {
                console.error(err);
                alert('Ошибка входа. Проверьте логин и пароль.');
            });
    };

    return (
        <div>
            <div className="header_other">
                <Header variant="other" />
            </div>
            <div className="second_screen-order">
                <div className="container">
                    <p className="text_main text_main-link">
                        <Link className="link_main" to="/">Главная</Link> / <Link className="link_yellow" to="/signin">Вход</Link>
                    </p>
                    <h2 className="title_main title_main-order">Вход в личный кабинет</h2>
                    <p className="text_main text_main-order">
                        Введите ваши учетные данные для входа в систему.
                    </p>
                    <form className="order_form order_form-other" onSubmit={handleLogin}>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="username">Имя пользователя</label>
                            <input
                                className="order_input"
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Введите имя пользователя"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="password">Пароль</label>
                            <input
                                className="order_input"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Введите пароль"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button className="order_button order_button-other" type="submit">
                            ВОЙТИ
                        </button>
                        <div style={{ textAlign: 'center', marginTop: '20px' }}>
                            <p className="text_main" style={{ color: '#2B2828' }}>
                                Нет аккаунта? <Link to="/signup" className="link_yellow">Зарегистрироваться</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default SignIn;
