import React, { useState } from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/esm/Button';

import registerImg from '../assets/registerImg.jpg'
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const navigate= useNavigate()
    
    const[username,setUsername]=useState("")
    const[password,setPassword]=useState("")
    const[email,setEmail]=useState("")

    

    const handleRegister=()=>{
        console.log(username,password,email);

        const userDetails={
            username,
            email,
            password
        }
        if(username && password && email){
            alert("Registeration Sucessfull")
            sessionStorage.setItem(userDetails.email ,JSON.stringify(userDetails))
            navigate('/Login')
        }
        else{
            alert("Please fill the form!")
        }
    }
    
  return (
    <div>
        <img src="/reactLogo.png" alt="" width={50}/>
        <Container>
        <Row>
            <Col className='my-5'>
                <img src={registerImg} alt="" width={'400px'}/>
            </Col>
                
            <Col className='my-5 p-5 text-center shadow rounded'>
                <h3>Register Here</h3>
                <FloatingLabel onChange={(e)=>setUsername(e.target.value)} controlId="floatingInput" label="UserName" className="mb-3">
                    <Form.Control type="text" placeholder="UserName" />
                </FloatingLabel>
                <FloatingLabel onChange={(e)=>setEmail(e.target.value)} controlId="floatingInput" label="Email address" className="mb-3" >
                    <Form.Control type="email" placeholder="name@example.com" />
                </FloatingLabel>
                <FloatingLabel onChange={(e)=>setPassword(e.target.value)} controlId="floatingPassword" label="Password">
                    <Form.Control type="password" placeholder="Password" />
                </FloatingLabel>
                
                <Button onClick={handleRegister} className='my-4'>Register</Button>
                <br/>
                <Link to={'/Login'} style={{textDecoration:'none', color:'black'}}>Alredy registered</Link>
                
        </Col>
        </Row>
    </Container>
    </div>
  )
}

export default Register