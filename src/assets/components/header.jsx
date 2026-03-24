import React from "react";
import logo from '../images/logonobg.png'

export function Header({bg}){
    

    return(
        <header className={`header ${bg?'header--bg':''}`}>
            <div className="header__logoc">
                <a href="#"><img className="header__logo" src={logo} alt="logo imperial" /></a>
            </div>
            <nav className="header__menu">
                <div className="header__menul">
                    <a href="#">HOME</a>
                    <a href="#projects">PROJECTS</a>
                </div>
                <div className="header__menur">
                    <a href="#philosophy">PHILOSOPHY</a>
                    <a href="#services">SERVICES</a>
                </div>
            </nav>
        </header>
    );
}