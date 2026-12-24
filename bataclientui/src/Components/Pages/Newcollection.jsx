import React from 'react'
import { useState, useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import '../../style.css'
export default function Newcollection() {
    const [newC, setNewc] = useState([])
    useEffect(() => {
        fetch('http://127.0.0.1:5176/newcollections/')
            .then((res) => res.json())
            .then((data) => {
                console.log(data)
                setNewc(data)
            })
            .catch((err) => { console.error(err) })
    }, [])
    return (
        <section className='py-5'>
            <Container>
                <Row>
                    <Col md={12}>
                        <div className="heading py-2">
                            <h1>Newcollection</h1>
                        </div>
                    </Col>
                </Row>

                <Row>

                    {
                        newC.map((pi) =>
                            <Col md={4}>
                                <div className='newcollection p-2 my-3'>
                                    <Card key={pi.id}>
                                        <Card.Img variant="top" src={pi.imgurl} className='imgcollection' />
                                        <Card.Body>
                                            <Card.Title>{pi.collection}</Card.Title>
                                            <Card.Text>
                                                {pi.collectrate}
                                            </Card.Text>
                                            <Button variant="primary">Pay Now</Button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                        )
                    }




                </Row>
            </Container>
        </section >
    )
}
