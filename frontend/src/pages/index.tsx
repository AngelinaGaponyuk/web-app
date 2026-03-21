import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, useHistory } from 'react-router-dom';
import { getUser } from '../service/auth';
import { createApplication } from '../service/api';
import '../App.css';

const Home: React.FC = () => {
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
        // Prepare payload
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
            <div className="main_screen">
                <Header variant="home" />
                <div className="container">
                    <div className="offer">
                        <h1 className="offer_title">Разработка проекта “VR-экскурсия по объекту недвижимости”</h1>
                        <p className="offer_text">Рассказываем об этапах разработки проекта с 
                            применением технологий 3D, программирования и 
                            виртуальной реальности.</p>
                        <Link className="offer_button" to="/order">ХОЧУ ЗАКАЗАТЬ</Link>
                    </div>
                </div>
            </div>
            <div className="second_screen">
                <div className="container">
                    <h2 className="title_center">Этапы создания VR-проекта</h2>
                    <div className="steps">
                        <div className="step">
                            <div className="step_img step_img1"></div>
                            <h3 className="step_title">3D-моделлирование интерьеров в Blender</h3>
                            <p className="step_text">Cоздается 3D-модель интерьера в Blender на основе готового чертежа с размерами (например, построенного в AutoCAD) и созданной мебели из библиотеки BlenderKit.</p>
                        </div>
                        <div className="step">
                            <div className="step_img step_img2"></div>
                            <h3 className="step_title">Интерактивная разработка в Unity</h3>
                            <p className="step_text">Посредством возможностей и, в частности, языка программирования C# оживляется 3D-модель, в которой можно перемещать некоторые предметы интерьера.</p>
                        </div>
                        <div className="step">
                            <div className="step_img step_img3"></div>
                            <h3 className="step_title">Интеграция с VR-гарнитурой через Steam</h3>
                            <p className="step_text">Приложение подключается к гарнитуре VR через SteamVR – инструмент Steam, обеспечивающий мгновенное погружение в виртуальную среду. </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="third_screen">
                <div className="container">
                    <div className="about">
                        <h2 className="title_left">Кому пригодится VR-проект</h2>
                        <p className="about_text">Данный VR-проект будет полезен, прежде всего, агентствам недвижимости, поскольку возможность предлагать своим клиентам уникальный и интерактивный опыт – это ключ к успешным продажам сегодня. Среди преимуществ:</p>
                        <ul className="about_list">
                            <li className="about_list-item about_list-item1">Повышение доступности объектов</li>
                            <li className="about_list-item about_list-item2">Экономия времени и ресурсов</li>
                            <li className="about_list-item about_list-item3">Расширение охвата аудитории</li>
                            <li className="about_list-item about_list-item4">Иммерсивный опыт</li>
                        </ul>
                        <p className="about_text about_text-end">Виртуальные экскурсии – не просто тренд, а настоящая необходимость для успешного развития любого агентства недвижимости.</p>
                    </div>
                </div>
            </div>
            <div className="fourth_screen">
                <div className="container">
                    <h2 className="title_center">Оставьте заявку на оформление заказа</h2>
                    <form className="order_form" onSubmit={handleSubmit}>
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
                        <button className="order_button" type="submit">ОТПРАВИТЬ</button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;
