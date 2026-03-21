import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, useHistory } from 'react-router-dom';
import { register } from '../service/auth';
import '../App.css';

const SignUp: React.FC = () => {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const history = useHistory();

    const handleRegistration = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Пароли не совпадают');
            return;
        }

        const payload = {
            username,
            email,
            is_superuser: false,
            password,
        };

        register(payload)
            .then(() => {
                alert('Регистрация успешна! Теперь вы можете войти.');
                history.push('/signin');
            })
            .catch((err) => {
                console.error(err);
                setError('Ошибка регистрации. Возможно, пользователь уже существует.');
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
                        <Link className="link_main" to="/">Главная</Link> / <Link className="link_yellow" to="/signup">Регистрация</Link>
                    </p>
                    <h2 className="title_main title_main-order">Регистрация нового аккаунта</h2>
                    <p className="text_main text_main-order">
                        Заполните форму ниже, чтобы создать учетную запись.
                    </p>
                    <form className="order_form order_form-other" onSubmit={handleRegistration}>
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
                            <label className="order_label" htmlFor="email">Электронная почта</label>
                            <input
                                className="order_input"
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Введите ваш e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="confirmPassword">Подтверждение пароля</label>
                            <input
                                className="order_input"
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Повторите пароль"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                        {error && (
                            <div style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>
                                {error}
                            </div>
                        )}
                        <button className="order_button order_button-other" type="submit">
                            ЗАРЕГИСТРИРОВАТЬСЯ
                        </button>
                        <div style={{ textAlign: 'center', marginTop: '20px' }}>
                            <p className="text_main" style={{ color: '#2B2828' }}>
                                Уже есть аккаунт? <Link to="/signin" className="link_yellow">Войти</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default SignUp;