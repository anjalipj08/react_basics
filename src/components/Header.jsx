import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
// icon 
import { FaReact } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <div >
        <Navbar expand="lg" style={{backgroundColor:'lightblue'}}>
        <Container>
            <div>
                <FaReact size={50}/>
                <Navbar.Brand href="#home" className='m-3' >React-Bootstrap</Navbar.Brand>
            </div>

            <div>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <Nav.Link href="/">Home</Nav.Link>
                    <Nav.Link href="./CounterPage">CounterApp</Nav.Link>
                    <Nav.Link href="./EventHandling">EventHandling</Nav.Link>
                    <Nav.Link href="./Calculator">Calculator</Nav.Link>
                    <Nav.Link href='./DecimalConvertion'>DecimalConvertion</Nav.Link>
                </Nav>
                </Navbar.Collapse>
            </div>
        </Container>
        </Navbar>
    </div>
  )
}

export default Header