import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const StudentsIndex = () => {
    const [students, setStudents] = useState([])
    const [search, setSearch] = useState("")
    const [pagination, setPagination] = useState({})
    const [currentPage, setCurrentPage] = useState(1)

    const fetchStudents = async (page = 1, query = "") => {
        try {
            const response = await axios.get(
                `http://localhost:8000/api/students?page=${page}&search=${query}`,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            )
            setStudents(response.data.data)
            setPagination(response.data)
            setCurrentPage(response.data.current_page)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchStudents(currentPage, search)
    }, [currentPage])

    // Debounce Search
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            setCurrentPage(1)
            fetchStudents(1, search)
        }, 500)

        return () => clearTimeout(delayDebounce)
    }, [search])

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                const response = await axios.delete(
                    `http://localhost:8000/api/students/${id}`,
                    {
                        headers: {
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                )
                toast.success(response.data.message)

                // handle empty last page
                if (students.length === 1 && currentPage > 1) {
                    setCurrentPage(currentPage - 1)
                } else {
                    fetchStudents(currentPage, search)
                }

            } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to delete')
            }
        }
    }

    return (
        <div>
            <section className="p-3 sm:p-5">
                <div className="mx-auto max-w-screen-xl px-4 lg:px-12">
                    <div className="bg-white shadow-md sm:rounded-lg overflow-hidden">

                        {/* Search + Add */}
                        <div className="flex flex-col md:flex-row items-center justify-between p-4 gap-4">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search student..."
                                className="border p-2 rounded w-full md:w-1/2"
                            />
                            <Link
                                to="/students/create"
                                className="bg-black text-white px-4 py-2 rounded"
                            >
                                Add Student
                            </Link>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs uppercase bg-gray-100">
                                    <tr>
                                        <th className="px-4 py-3">#</th>
                                        <th className="px-4 py-3">Name</th>
                                        <th className="px-4 py-3">Father Name</th>
                                        <th className="px-4 py-3">Email</th>
                                        <th className="px-4 py-3">Phone</th>
                                        <th className="px-4 py-3">Class</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.length > 0 ? students.map((student, index) => (
                                        <tr key={student.id} className="border-b">
                                            <td className="px-4 py-3">
                                                {(pagination.current_page - 1) * pagination.per_page + index + 1}
                                            </td>
                                            <td className="px-4 py-3">{student.name}</td>
                                            <td className="px-4 py-3">{student.father_name}</td>
                                            <td className="px-4 py-3">{student.email}</td>
                                            <td className="px-4 py-3">{student.phone}</td>
                                            <td className="px-4 py-3">{student.student_class?.name || 'N/A'}</td>
                                            <td className="px-4 py-3 space-x-3">
                                                <Link
                                                    to={`/students/${student.id}/edit`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(student.id)}
                                                    className="text-red-600 hover:underline"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="7" className="text-center p-4">
                                                No students available
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-between items-center p-4">
                            <span className="text-sm text-gray-600">
                                Showing {pagination.from} to {pagination.to} of {pagination.total}
                            </span>
                            <div className="flex gap-2">
                                <button
                                    disabled={!pagination.prev_page_url}
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    className="px-3 py-1 border rounded disabled:opacity-50"
                                >
                                    Previous
                                </button>
                                {Array.from({ length: pagination.last_page || 0 }, (_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`px-3 py-1 border rounded ${
                                            currentPage === i + 1 ? "bg-black text-white" : ""
                                        }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                                <button
                                    disabled={!pagination.next_page_url}
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    className="px-3 py-1 border rounded disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}

export default StudentsIndex