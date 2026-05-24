import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../styles/PageControllerStyle.css";

function PageControllerComponent({ paginaAtual, setPaginaAtual, url }) {

    const [totalDePaginas, setTotalDePaginas] = useState(1);
    fetch(url)
        .then(res => {
            const link = res.headers.get("Link");

            if (link) {
                const lastLink = link
                    .split(",")
                    .find(l => l.includes('rel="last"'));

                if (lastLink) {
                    const match = lastLink.match(/page=(\d+)/);
                    const totalPages = match ? Number(match[1]) : 1;
                    setTotalDePaginas(totalPages);
                }
            }
            return res.json();
        })


    function handleClick() {
        if (paginaAtual < totalDePaginas) {
            const resultado = paginaAtual + 1;
            setPaginaAtual(resultado);
        }
    }

    function handleLastPage() {
        if (paginaAtual > 1) {
            const resultado = paginaAtual - 1;
            setPaginaAtual(resultado);
        }
    }
    return (
        <div className="button-controller-pages">
            <ChevronLeft color={paginaAtual === 1 ? "#242326" : "white"} 
            style={paginaAtual === 1 ? {cursor: "auto"} : {cursor:"pointer"}}
            className="Chevrons" onClick={() => handleLastPage()} size={50}/>
            <p>{paginaAtual}</p>
            <ChevronRight color={paginaAtual === totalDePaginas ? "#242326" : "white"} 
            style={paginaAtual === totalDePaginas ? {cursor: "auto"} : {cursor:"pointer"}}
            className="Chevrons" onClick={() => handleClick()} size={50}/>
        </div>
    )
}
export default PageControllerComponent;