import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion"

import '../styles/paineis-destaques.css';

function SlidesComponent({ filtros }) {
    const [slideAtual, setSlideAtual] = useState(0);
    const [progressBarValue, setProgressBarValue] = useState(0);

    // passar imagens dps de alguns segundos
    const slidesInfo = [{
        path: '../src/assets/images/projetos/projeto-louja.png',
        name: 'Louja - Loja virtual',
        type: "Projetos-FullStack",
        link: "https://souls-wiki-finder.vercel.app/"
    },
    {
        path: '../src/assets/images/projetos/projeto-souls.png',
        name: 'SoulsWikiFinder - Encaminhador',
        type: "Projetos-Frontend",
        link: "https://souls-wiki-finder.vercel.app/"
    }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const item = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3
            }
        }
    };

    const slidesFiltrados = filtros.length > 0 ? slidesInfo.filter(
        slide => filtros.includes(slide.type)) : slidesInfo;

    const nextSlide = (() => {
        setSlideAtual(prev =>
            prev === slidesFiltrados.length - 1 ? 0 : prev + 1
        );
        setProgressBarValue(0);
    })
    const prevSlide = (() => {
        setSlideAtual(prev =>
            prev === 0 ? slidesFiltrados.length - 1 : prev - 1
        );
        setProgressBarValue(0);
    })
    useEffect(() => {
        if (slidesFiltrados.length > 1) {
            const interval = setInterval(() => {
                setProgressBarValue(prev => {
                    if (prev >= 100) {
                        // se barra chegar aos 100%?
                        setSlideAtual(slideAtual < slidesFiltrados.length - 1 ? slideAtual + 1 : 0);
                        return 0
                    }
                    return prev + 1;
                });
            }, 80);
            return () => clearInterval(interval)
        }
    }, [slidesFiltrados]);

    useEffect(() => {
        if (slideAtual >= slidesFiltrados.length) {
            setSlideAtual(0);
        }
        console.log(`bar-loading${slidesFiltrados.length === 1 ? "-disable" : ""}`);
    }, [slidesFiltrados.length])

    // como fazer a animação? quando mudar?
    // esquemas de slides

    useEffect(() => {
        setSlideAtual(0);
        setProgressBarValue(0);
    }, [filtros]);

    if (slidesFiltrados.length === 0) {
        return <p style={{ textAlign: "center" }}>Nenhum projeto encontrado</p>;
    }

    return (
        <div id="container-slide" style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignSelf: "center" }}>
            <ChevronLeft className={`Chevrons${slidesFiltrados.length === 1 ? "-disable" : ""}`}
                onClick={prevSlide} size={80} style={{ alignSelf: "center" }} />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
                {/* Barra de carregamento, não parece necessario nem visualmente bonito */}
                {/* <div className={`bar-loading${slidesFiltrados.length === 1 ? "-disable" : ""}`}>
                    <div className={`bar-progress${slidesFiltrados.length === 1 ? "-disable" : ""}`} style={{
                        width: `${progressBarValue}%`,
                        transition: `width 0.08s ease-in-out`
                    }} />
                </div> */}
                <motion.a href={slidesFiltrados[slideAtual].link} target="_blank"
                    key={slideAtual}
                    variants={container}
                    initial="hidden"
                    animate="show">
                    <motion.img className="imagem-princial" src={slidesFiltrados[slideAtual].path} alt="imagem1"
                        variants={item} />
                </motion.a>
                <h2 style={{ margin: "0", fontSize: "1.2rem" }}>{slidesFiltrados[slideAtual].name}</h2>
            </div>
            <ChevronRight className={`Chevrons${slidesFiltrados.length === 1 ? "-disable" : ""}`}
                onClick={nextSlide} size={80} style={{ alignSelf: "center" }}></ChevronRight>
        </div>
    )
}
export default SlidesComponent;