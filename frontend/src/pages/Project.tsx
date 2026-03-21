import * as React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import '../App.css';

const Project: React.FC = () => {
    return (
        <div>
            <div className="header_other">
                <Header variant="other" />
            </div>
            <div className="second_screen-project">
                <div className="container">
                    <p className="text_main text_main-link">
                        <Link className="link_main" to="/">Главная</Link> / <Link className="link_yellow" to="/project">О проекте</Link>
                    </p>
                    <h2 className="title_main">Как создается VR-проект</h2>
                    <div className="group_step">
                        <div className="group_step-img group_step-img1"></div>
                        <div className="group_step-text">
                            <h3 className="group_step-title">1. 3D-моделлирование интерьеров в Blender</h3>
                            <p className="text_main text_main-step">Процесс начинается с создания детальной 3D-модели интерьера в мощном инструменте Blender. На основе предоставленных чертежей с точными размерами, будь то результат работы в AutoCAD или другом САПР, дизайнеры воплощают в жизнь цифровой двойник пространства.</p>
                            <p className="text_main text_main-step">Особое внимание уделяется мебели: для ускорения и повышения качества процесса активно используется библиотека BlenderKit, предлагающая обширный выбор готовых 3D-моделей мебели. Это позволяет не только добиться высокой степени детализации, но и ускорить этап моделирования, фокусируясь на нюансах дизайна и эргономики, а не на рутинном создании каждого элемента.</p> 
                            <p className="text_main text_main-step">Результатом становится фотореалистичная или стилизованная под задачу 3D-сцена, готовая к дальнейшему оживлению.</p>
                        </div> 
                    </div>
                    <div className="group_step">
                        <div className="group_step-text">
                            <h3 className="group_step-title">2. Интерактивная разработка в Unity</h3>
                            <p className="text_main text_main-step">Следующий этап – трансформация статичной 3D-модели в живое, интерактивное пространство с помощью игрового движка Unity, а именно бесплатного приложения Unity Hub. Здесь посредством возможностей языка программирования C# 3D-модель обретает функциональность. </p>
                            <p className="text_main text_main-step">Скрипты позволяют реализовать различные сценарии взаимодействия: пользователи могут свободно перемещаться по виртуальному интерьеру, а также интерактивно взаимодействовать с отдельными элементами. Например, появляется возможность передвигать мебель или изменять ее положение, что открывает широкие перспективы для экспериментов с дизайном и планировкой в режиме реального времени. </p> 
                            <p className="text_main text_main-step">Этот этап превращает статичную визуализацию в увлекательный и полезный инструмент.</p>
                        </div>
                        <div className="group_step-img group_step-img2"></div>
                    </div>
                    <div className="group_step">
                        <div className="group_step-img group_step-img3"></div>
                        <div className="group_step-text">
                            <h3 className="group_step-title">3. Интеграция с VR-гарнитурой через Steam</h3>
                            <p className="text_main text_main-step">Кульминацией разработки становится интеграция с системами виртуальной реальности.</p>
                            <p className="text_main text_main-step">Приложение подключается к VR-гарнитуре посредством SteamVR, мощного инструмента платформы Steam. SteamVR обеспечивает seamless-соединение и оптимальную работу с широким спектром VR-устройств, гарантируя низкую задержку и высокую частоту кадров для максимального реализма. Это позволяет пользователям не просто наблюдать за виртуальным пространством, а ощущать его, погружаясь в интерьер так, как если бы они находились в реальном мире, исследуя его с полным эффектом присутствия.</p> 
                            <p className="text_main text_main-step">Такая интеграция открывает новые горизонты для презентации проектов, обучения и даже виртуального туризма.</p>
                        </div> 
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Project;