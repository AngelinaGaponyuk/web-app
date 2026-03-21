import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import '../App.css';

const Application: React.FC = () => {
    return (
        <div>
            <div className="header_other">
                <Header variant="other" />
            </div>
            <div className="second_screen-application">
                <div className="container">
                    <p className="text_main text_main-link">
                        <Link className="link_main" to="/">Главная</Link> / <Link className="link_yellow" to="/application">Область применения</Link>
                    </p>
                    <h2 className="title_main title_main-application">VR-туры: новый формат контента для агентств недвижимости</h2>
                    <div className="application_img"></div>
                    <div className="application_text">
                        <p className="text_main text_main-application">В динамично развивающемся мире, где технологии стирают границы и преобразуют индустрии, сфера недвижимости не остается в стороне. Агентства, стремящиеся к лидерству и максимальной эффективности, активно внедряют инновационные решения. Наш VR-проект, основанный на создании иммерсивных туров с использованием шлемов виртуальной реальности и специализированных консолей, предлагает революционный подход к презентации объектов, уводя в прошлое устаревшие методы и открывая дверь в будущее продаж.</p>
                        <h3 className="title_application">Повышение доступности объектов</h3>
                        <p className="text_main text_main-advantage">Виртуальные туры демократизируют процесс выбора. Клиенты из любой точки мира, вне зависимости от времени суток, могут совершить детальный осмотр, что значительно расширяет географию потенциальных покупателей.</p>
                        <h3 className="title_application">Экономия времени и ресурсов</h3>
                        <p className="text_main text_main-advantage">Проведение виртуальных экскурсий позволяет отсеять нецелевые запросы на ранней стадии, экономя время агентов и сокращая операционные расходы. Фокус смещается на действительно заинтересованных клиентов, увеличивая конверсию.</p>
                        <h3 className="title_application">Расширение охвата аудитории</h3>
                        <p className="text_main text_main-advantage">Инновационный формат привлечет новую, технологически продвинутую аудиторию, которую невозможно достичь традиционными методами. Ваш бренд станет ассоциироваться с современностью и прогрессивностью.</p>
                        <h3 className="title_application">Иммерсивный опыт</h3>
                        <p className="text_main text_main-advantage-end">Ощущение присутствия, возможность "почувствовать" пространство – это то, что превосходит любые фотографии или видео. Этот эмоциональный аспект играет решающую роль в принятии решения о покупке, создавая прочную связь между клиентом и объектом.</p>
                        <p className="text_main text_main-application">Виртуальные экскурсии с полным погружением – это не просто тренд, а настоящая необходимость для успешного развития любого агентства недвижимости, стремящегося предложить своим клиентам лучший сервис и достичь новых высот в продажах.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Application;