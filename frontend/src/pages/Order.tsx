import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, useHistory } from 'react-router-dom';
import { getUser } from '../service/auth';
import { createApplication } from '../service/api';
import '../App.css';

const Order: React.FC = () => {
    const [auth, setAuth] = React.useState(false);
    const [user, setUser] = React.useState<any>(null);
    const [form, setForm] = React.useState({
        fio: '',
        company: '',
        address: '',
        email: '',
        phone: ''
    });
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

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!auth) {
            history.push('/signin');
            return;
        }
        const payload = {
            user_id: user.id,
            ...form,
            status: 'under consideration'
        };
        createApplication(payload)
            .then(() => {
                alert('Заявка успешно отправлена!');
                setForm({
                    fio: '',
                    company: '',
                    address: '',
                    email: '',
                    phone: ''
                });
            })
            .catch((err) => {
                console.error(err);
                alert('Ошибка при отправке заявки.');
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
                        <Link className="link_main" to="/">Главная</Link> / <Link className="link_yellow" to="/order">Оформить заказ</Link>
                    </p>
                    <h2 className="title_main title_main-order">Хотите заказать разработку VR-проекта?</h2>
                    <p className="text_main text_main-order">Оставьте заявку, заполнив форму ниже. Мы свяжемся с вами в ближайшее время.</p>
                    <form className="order_form order_form-other" onSubmit={handleSubmit}>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="fio">Представьтесь</label>
                            <input className="order_input" type="text" name="fio" placeholder="Ваши ФИО" value={form.fio} onChange={handleInputChange} required />
                        </div>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="company">Где работаете</label>
                            <input className="order_input" type="text" name="company" placeholder="Название вашей организации" value={form.company} onChange={handleInputChange} required />
                        </div>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="address">Расположение</label>
                            <input className="order_input" type="text" name="address" placeholder="Адрес вашей организации" value={form.address} onChange={handleInputChange} required />
                        </div>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="email">Электронная почта</label>
                            <input className="order_input" type="email" name="email" placeholder="Ваш e-mail" value={form.email} onChange={handleInputChange} required />
                        </div>
                        <div className="order_form-group">
                            <label className="order_label" htmlFor="phone">Контактный телефон</label>
                            <input className="order_input" type="tel" name="phone" placeholder="Ваш телефон" value={form.phone} onChange={handleInputChange} required />
                        </div>
                        <button className="order_button order_button-other" type="submit">ОТПРАВИТЬ</button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Order;