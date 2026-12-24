import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import '../../style.css'
import Logoimg from '../../assets/logo.jpg'
import { Link } from 'react-router-dom';

export default function Menubar() {
    const menuItems = [
        { menuid: 1, menuName: "Home", menuLink: "/" },
        { menuid: 2, menuName: "Mens", menuLink: "/mens" },
        { menuid: 3, menuName: "Womens", menuLink: "/womens" },
        { menuid: 4, menuName: "Kids", menuLink: "/kids" },
        { menuid: 5, menuName: "Brand", menuLink: "/brands" },
        { menuid: 6, menuName: "New Collections", menuLink: "/newcollections" },
        { menuid: 7, menuName: "Connect", menuLink: "/connect" },
    ]
    return (
        <header className='myheader'>
            <Navbar expand="lg" className="bg-body-tertiary py-4">
                <Container>
                    <Navbar.Brand href="#home"> <img src={Logoimg} alt="logo" /> </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            {
                                menuItems.map((mi) => <Nav.Link as={Link} key={mi.menuid} to={mi.menuLink}> {mi.menuName} </Nav.Link>)
                            }
                        </Nav>
                    </Navbar.Collapse>



                    {/* <div className="logo">
                        <Navbar.Brand href="#home">Bata</Navbar.Brand>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    </div>
                    <div className="menus">
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto">
                                {
                                    menuItems.map((mi) => <Nav.Link key={mi.menuid} href="#home"> {mi.menuName} </Nav.Link>)
                                }
                            </Nav>
                        </Navbar.Collapse>
                    </div> */}
                </Container>
            </Navbar>
        </header>
    )
}
