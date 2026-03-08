import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FormHeading } from '../../components/FormHeading'
import { InputLabel } from '../../components/InputLabel'
import { Input } from '../../components/Input'
import { TextArea } from '../../components/TextArea'
import { PrimaryButton } from '../../components/PrimaryButton'
import { toast } from 'react-toastify'

const StudentEdit = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [student, setStudent] = useState({
        name: '',
        father_name: '',
        email: '',
        phone: '',
        address: '',
        class_id: ''
    })
    const [classes, setClasses] = useState([])

    // Fetch student data
    const fetchStudent = async () => {
        try {
            const response = await axios.get(`http://localhost:8000/api/students/${id}/edit`, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                },
            })
            setStudent(response.data)
        } catch (error) {
            console.error('Error fetching student:', error)
            toast.error('Failed to fetch student data')
        }
    }

    // Fetch classes for dropdown
    const fetchClasses = async () => {
    try {
        const response = await axios.get('http://localhost:8000/api/student-classes', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
        })
        setClasses(response.data.data || [])
    } catch (error) {
        console.error('Error fetching classes:', error)
        toast.error('Failed to fetch classes')
        setClasses([])
    }
}

    useEffect(() => {
        fetchStudent()
        fetchClasses()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.put(`http://localhost:8000/api/students/${id}`, student,
            {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token"),
                },
            }
            )
            console.log(response.data)
            toast.success(response.data.message)
            // Redirect back to students index
            navigate('/students')
        } catch (error) {
            console.log( error)
            toast.error(error.response.data.message)
        }
    }

    return (
        <div>
            <section className="py-8 px-4 mx-auto max-w-2xl lg:py-16">
                <FormHeading text={`Edit ${student.name}`} />
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="name" text="Student Name" />
                            <Input
                                id="name"
                                name="name"
                                placeholder="Enter student name"
                                required
                                value={student.name}
                                onChange={(e) => setStudent({ ...student, name: e.target.value })}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="father_name" text="Father Name" />
                            <Input
                                id="father_name"
                                name="father_name"
                                placeholder="Enter father's name"
                                required
                                value={student.father_name}
                                onChange={(e) => setStudent({ ...student, father_name: e.target.value })}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="email" text="Email" />
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter email"
                                required
                                value={student.email}
                                onChange={(e) => setStudent({ ...student, email: e.target.value })}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="phone" text="Phone" />
                            <Input
                                id="phone"
                                name="phone"
                                placeholder="Enter phone"
                                required
                                value={student.phone}
                                onChange={(e) => setStudent({ ...student, phone: e.target.value })}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="address" text="Address" />
                            <TextArea
                                id="address"
                                name="address"
                                rows="4"
                                placeholder="Enter address"
                                required
                                value={student.address}
                                onChange={(e) => setStudent({ ...student, address: e.target.value })}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <InputLabel htmlFor="class_id" text="Class" />
                            <select
                                id="class_id"
                                name="class_id"
                                required
                                value={student.class_id}
                                onChange={(e) => setStudent({ ...student, class_id: e.target.value })}
                                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg p-2 w-full"
                            >
                                <option value="">Select class</option>
                                {classes.map((cls) => (
                                    <option key={cls.id} value={cls.id}>
                                        {cls.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <PrimaryButton text="Update Student" />
                </form>
            </section>
        </div>
    )
}

export default StudentEdit
