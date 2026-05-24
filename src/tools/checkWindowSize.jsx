import { useEffect, useState } from "react";

function checkWindowSize({isMobile, setIsMobile}) {

    useEffect(() => {
        function handleResize() {
            if (window.innerWidth < 740) {
                console.log("Tela pequena");
                setIsMobile(true);
            }
            else {
                console.log("Tela grande");
                setIsMobile(false);
            }
        }

        window.addEventListener('resize', handleResize);

        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);
}

export default checkWindowSize;