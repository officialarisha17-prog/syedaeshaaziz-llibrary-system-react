import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Input } from '../../components/Input'
import { TextArea } from '../../components/TextArea'
import { PrimaryButton } from '../../components/PrimaryButton'
import { InputLabel } from '../../components/InputLabel'
import { FormHeading } from '../../components/FormHeading'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const StudentCreate = () => {

  const [classes, setClasses] = useState([])
  const navigate = useNavigate()

  // ✅ Fetch Classes
  const fetchClasses = async () => {
    try {
      const response = await axios.get(
        'http://localhost:8000/api/student-classes',
        {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
        }
      )
      setClasses(response.data.data || response.data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchClasses()
  }, [])

  // ✅ Formik
  const formik = useFormik({
    initialValues: {
      name: '',
      father_name: '',
      email: '',
      address: '',
      phone: '',
      class_id: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      father_name: Yup.string().required('Father name is required'),
      email: Yup.string().email('Invalid email').required('Email is required'),
      address: Yup.string().required('Address is required'),
      phone: Yup.string()
        .min(10, 'Phone must be at least 10 digits')
        .required('Phone is required'),
      class_id: Yup.string().required('Please select a class')
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const response = await axios.post(
          'http://localhost:8000/api/students',
          values,
          {
            headers: {
              Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
          }
        )

        toast.success(response.data.message)
        resetForm()
        navigate('/students')

      } catch (error) {
        toast.error(error.response?.data?.message || 'Something went wrong')
      } finally {
        setSubmitting(false)
      }
    }
  })

  return (
    <section>
      <div className="py-8 px-4 mx-auto max-w-2xl lg:py-16">

        <FormHeading text="Add a new student" />

        <form onSubmit={formik.handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">

            {/* Name */}
            <div className="sm:col-span-1">
              <InputLabel htmlFor="name" text="Name" />
              <Input
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm">{formik.errors.name}</p>
              )}
            </div>

            {/* Father Name */}
            <div className="sm:col-span-1">
              <InputLabel htmlFor="father_name" text="Father Name" />
              <Input
                name="father_name"
                value={formik.values.father_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.father_name && formik.errors.father_name && (
                <p className="text-red-500 text-sm">{formik.errors.father_name}</p>
              )}
            </div>

            {/* Email */}
            <div className="sm:col-span-2">
              <InputLabel htmlFor="email" text="Email" />
              <Input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <InputLabel htmlFor="address" text="Address" />
              <TextArea
                name="address"
                rows="4"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.address && formik.errors.address && (
                <p className="text-red-500 text-sm">{formik.errors.address}</p>
              )}
            </div>

            {/* Phone */}
            <div className="sm:col-span-2">
              <InputLabel htmlFor="phone" text="Phone" />
              <Input
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-500 text-sm">{formik.errors.phone}</p>
              )}
            </div>

            {/* Class Select */}
            <div className="sm:col-span-2">
              <InputLabel htmlFor="class_id" text="Select Class" />
              <select
                name="class_id"
                value={formik.values.class_id}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="border rounded p-2 w-full"
              >
                <option value="">Select class</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                  </option>
                ))}
              </select>
              {formik.touched.class_id && formik.errors.class_id && (
                <p className="text-red-500 text-sm">{formik.errors.class_id}</p>
              )}
            </div>

          </div>

          <PrimaryButton
            text={formik.isSubmitting ? "Creating..." : "Create Student"}
            disabled={formik.isSubmitting}
          />

        </form>
      </div>
    </section>
  )
}

export default StudentCreate