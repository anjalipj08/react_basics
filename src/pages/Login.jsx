import React, { useState } from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/esm/Button';

import loginImg from '../assets/login.jpg'
import { Link } from 'react-router-dom';

function Login() {
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  
  const handleLogin=()=>{
    console.log(email,password);
    
    
    if(email && password){
        const data=JSON.parse(sessionStorage.getItem(email))
        if(data){
           if(data.password== password && data.email==email) {
                alert("Login Sucessfull..")
           }
           else{
            alert("Incorrect Password")
           }
        }
        else{
            alert("User not present!")
        }
        // console.log(data);
        
    }
    else{
        alert("Fill data")
    }
  }
    
  return (
    <div >
        {/* <img src="/reactLogo.png" alt="" width={50}/> */}
        <Container>
        <Row>
            <Col className='my-5'>
                <img src={loginImg} alt="" width={'400px'}/>
            </Col>
                
            <Col className='my-5 p-5 text-center shadow rounded'>
                <h3>Login Here</h3>
                <FloatingLabel onChange={(e)=>setEmail(e.target.value)} controlId="floatingInput" label="Email address" className="mb-3">
                    <Form.Control type="email" placeholder="name@example.com" />
                </FloatingLabel>
                <FloatingLabel onChange={(e)=>setPassword(e.target.value)} controlId="floatingPassword" label="Password">
                    <Form.Control type="password" placeholder="Password" />
                </FloatingLabel>
                <Button onClick={handleLogin} className='my-4'>Login</Button>
                <br/>
                <Link to={'/Register'} style={{textDecoration:'none', color:'black'}}> New here? Register Now</Link> 
        </Col>
        </Row>
    </Container>
    </div>
  )
}

export default Login