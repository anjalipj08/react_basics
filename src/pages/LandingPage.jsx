import React from 'react'
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import { Link } from 'react-router-dom';
import './LandingPage.css'

function LandingPage() {
  return (
    <div className='Ld1'>
        <Link to={'./Login'}>
            <Button variant="success">Get Started</Button>
        </Link>
        
    </div>
  )
}

export default LandingPage