
import React from 'react'
import '../../style.css'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useState, useEffect } from 'react';
import axios from 'axios'

export default function Support() {

    const [supportdata, setSupportda] = useState({ cfullname: "", cemail: "", cmobile: "", creason: "", });
    const [serr, setSerr] = useState('')
    const [customerquery, setCustomerquery] = useState([])
    const [editid, setEditid] = useState(null)
    const [editdata, setEditdata] = useState({ cfullname: "", cemail: "", cmobile: "", creason: "", })

    const handleChange = (event) => {
        setSupportda({ ...supportdata, [event.target.name]: event.target.value });
        setSerr("")

        setEditdata({ ...editdata, [event.target.name]: event.target.value });
    }


    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!supportdata.cfullname || !supportdata.cemail || !supportdata.cmobile || !supportdata.creason) {
            setSerr("Please fill the correct data")
            return;
        }

        try {
            await axios.post('http://127.0.0.1:5176/supportdata/', supportdata);
            alert('data saved in server');

            console.log(supportdata);
            setSupportda({ cfullname: "", cemail: "", cmobile: "", creason: "", })

            getCustomerquery()

        }
        catch (err) {
            console.log(err);
            alert('data not sent server..!!');
        }
    }

    const getCustomerquery = async () => {
        try {
            const customerQueryies = await axios.get('http://127.0.0.1:5176/supportcustomeberdata/');
            console.log("data's are loaded", customerQueryies)
            setCustomerquery(customerQueryies.data)
        }
        catch (err) {
            console.error('data not loaded or not available', err);
        }
    }

    useEffect(() => {
        setTimeout(() => {
            getCustomerquery()
        }, 2000)
    }, [])



    const handleEdit = (id) => {

        const updatedata = customerquery.find((qi) => qi.id === id)

        setEditdata({
            cfullname: updatedata.cfullname,
            cemail: updatedata.cemail,
            cmobile: updatedata.cmobile,
            creason: updatedata.creason
        })

        setEditid(id)

    }



    const handleEditChange = (event) => {

        setEditdata({
            ...editdata,
            [event.target.name]: event.target.value
        })

    }



    const handleUpdate = async (event) => {

        event.preventDefault();

        try {

            await axios.put(`http://127.0.0.1:5176/supportcustomeberupdatedata/${editid}`, editdata)

            alert('Customer data updated successfully')

            setEditdata({ cfullname: "", cemail: "", cmobile: "", creason: "" })

            setEditid(null)

            getCustomerquery()

        }
        catch (err) {

            console.log(err)
            alert('Data not updated')

        }

    }


    const handleDelete = async (id) => {

        const confirmdelete = window.confirm('Are you sure you want to delete this data?')

        if (confirmdelete) {

            try {

                await axios.delete(`http://127.0.0.1:5176/supportcustomeberdeletedata/${id}`)

                alert('Customer data deleted successfully')

                getCustomerquery()

            }
            catch (err) {

                console.log(err)
                alert('Data not deleted')

            }

        }

    }


    return (
        <section className='Formsupport'>
            <Container>
                <Row>
                    <Col md={2}></Col>
                    <Col md={8}>
                        <div className="form p-3 my-3">
                            <form onSubmit={handleSubmit}>
                                <div className="formtitle">
                                    <h2>Contact us Support Team...!</h2>
                                    {serr && <p> {serr} </p>}
                                </div>
                                <div className="inputs">
                                    <label htmlFor="cname">Customer Full Name</label>
                                    <div>
                                        <input type="text" name='cfullname' placeholder='Enter your full name'
                                            onChange={handleChange} value={supportdata.cfullname} />
                                        {serr && <p> {serr} </p>}
                                    </div>
                                </div>
                                <div className="inputs">
                                    <label htmlFor="cname">Customer Email</label>
                                    <div>
                                        <input type="email" name='cemail' placeholder='Enter your Email'
                                            onChange={handleChange} value={supportdata.cemail} />
                                        {serr && <p> {serr} </p>}
                                    </div>
                                </div>
                                <div className="inputs">
                                    <label htmlFor="cname">Customer Mobile Numebr</label>
                                    <div>
                                        <input type="tel" name='cmobile' placeholder='Enter your Mobile number'
                                            onChange={handleChange} value={supportdata.cmobile} />
                                        {serr && <p> {serr} </p>}
                                    </div>
                                </div>
                                <div className="inputs">
                                    <label htmlFor="cname">Reason for Contacting</label>
                                    <div>
                                        <textarea name="creason" placeholder='Enter your reason shortly.....!!!!!'
                                            onChange={handleChange} value={supportdata.creason} ></textarea>
                                        {serr && <p> {serr} </p>}
                                    </div>
                                </div>
                                <div className="inputs">
                                    <button type='submit'>Send a Messages....!!!</button>
                                </div>
                            </form>
                        </div>
                    </Col>
                    <Col md={2}></Col>
                </Row>

                <Row className='py-5'>
                    <Col md={12}>

                        <div className="customerqueries">
                            <h3>Customer's Queries </h3>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Q.No</th>
                                        <th>Customer Name</th>
                                        <th>Customer Email</th>
                                        <th>Customer Mobile</th>
                                        <th>Customer Query</th>
                                        <th colSpan={2}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        customerquery.map((qi) =>
                                            <tr key={qi.id}>
                                                <td>{qi.id}</td>
                                                <td>{qi.cfullname}</td>
                                                <td>{qi.cemail}</td>
                                                <td>{qi.cmobile}</td>
                                                <td>{qi.creason}</td>
                                                <td><button type="button" className='edit' onClick={() => { handleEdit(qi.id) }}>Edit</button></td>
                                                <td><button type="button" className='delete' onClick={() => handleDelete(qi.id)}>Delete</button></td>
                                            </tr>
                                        )
                                    }

                                    <tr>
                                        <td colSpan={7}>
                                            {editid !== null && (
                                                <form onSubmit={handleUpdate}>
                                                    <h2>Edit Customer Queries</h2>
                                                    <input type="text" name='cfullname' value={editdata.cfullname} onChange={handleEditChange} />
                                                    <input type="text" name='cemail' value={editdata.cemail} onChange={handleEditChange} />
                                                    <input type="text" name='cmobile' value={editdata.cmobile} onChange={handleEditChange} />
                                                    <input type="text" name='creason' value={editdata.creason} onChange={handleEditChange} />
                                                    <div className="inputs">
                                                        <button type='submit'>Save Updates</button>
                                                        <button type="button" onClick={() => setEditid(null)}>Cancel</button>
                                                    </div>
                                                </form>
                                            )}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </Col>
                </Row>
            </Container>
        </section>
    )
}
