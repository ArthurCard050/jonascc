import { useEffect } from 'react'
import './Loading.styles.css'
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

function Loading(){

    const progressBarRef = useRef(null);
    const containerLoading = useRef(null);
    const navigate = useNavigate()

    useEffect(() => {
        let progress = 0;
        let intervalId = setInterval(() => {
            if(progress <= 100){
                progressBarRef.current.style.width = `${progress}%`
                progress = progress + 10
            }
        }, 200)

        setTimeout(() => {
            clearInterval(intervalId);
            containerLoading.current.style.display = 'none'
            navigate('/login')
        }, 3000);
    })

    return (
        <>
            <div className="container-loading" ref={containerLoading}>
                <div className="img-logo"></div>
                <div className="container-progressbar">
                    <div className="progress-container">
                        <div className="progress" ref={progressBarRef}></div>
                    </div>
                    <p>Carregando...</p>
                </div>
            </div>
        </>
    )
}

export default Loading