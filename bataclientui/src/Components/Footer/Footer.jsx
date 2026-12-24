import React from 'react'
import '../../style.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Logoimg from '../../assets/logo.jpg'
import { FaWhatsapp } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";


export default function Footer() {
    return (
        <footer>
            <Container fluid>
                <Row>
                    <Col md={2}></Col>
                    <Col md={8}>
                        <div className="footerbox text-center p-5 my-3">
                            <img src={Logoimg} alt="logo" />
                            <h2> Shoppiee <span className='p-3'>'s</span> Shop</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                            <ul>
                                <li><a href="#"> <FaWhatsapp /> </a></li>
                                <li><a href="#"> <FaInstagram /></a></li>
                                <li><a href="#"> <FaTelegramPlane /></a></li>
                            </ul>
                        </div>
                    </Col>
                    <Col md={2}></Col>
                </Row>
            </Container>
        </footer>
    )
}
