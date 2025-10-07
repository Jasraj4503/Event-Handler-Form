import { useState } from "react"

const Form = () => {
    const [users, setUser] = useState({
        department: [],
    })
    const [show, setShow] = useState(false)
    function Input(event) {
        // console.log(event.target.name)
        // console.log(event.target.value)

        const { name, value, type, checked } = event.target

        if (type === "checkbox" && name === "department") {
            let updatedDepartments = [...users.department]

            if (checked) {
                // Add Checked value
                updatedDepartments.push(value)   
            }
            else {
                // Remove unchecked value
                updatedDepartments = updatedDepartments.filter((item) => item !== value)
            }
            setUser({...users, department: updatedDepartments})
        }
        else{
            setUser({ ...users, [name]: value })
             // console.log(users)
        }
    }
    function showData(e) {
        e.preventDefault()
        setShow(true)
    }

    return (
        <>
            <div className="container">
                <div className="form-container">
                    <h2>Student Registration Form</h2>
                    <form onSubmit={showData}>

                        {/* <!-- Roll No --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Roll no. :</label>
                            <div className="col-sm-9">
                                <input type="text" className="form-control" placeholder="Roll No." name="rollno" onChange={(e) => Input(e)} />
                                {/* <p>{users.rollno}</p> */}
                            </div>
                        </div>

                        {/* <!-- Student Name --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Student name :</label>
                            <div className="col-sm-9">
                                <input type="text" className="form-control" name="username" placeholder="Your Name" onChange={(e) => Input(e)} />
                            </div>
                        </div>

                        {/* <!-- Date of Birth --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Date of birth :</label>
                            <div className="col-sm-9">
                                <input type="date" className="form-control" placeholder="Day" name="birthdate" onChange={(e) => Input(e)} />
                            </div>
                        </div>

                        {/* <!-- Mobile No --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Mobile no. :</label>
                            <div className="col-sm-9">
                                <input type="number" className="form-control" placeholder="Mobile No." name="number" onChange={(e) => Input(e)} />
                            </div>
                        </div>

                        {/* <!-- Email --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Email id :</label>
                            <div className="col-sm-9">
                                <input type="email" className="form-control" placeholder="Email id" name="email" onChange={(e) => Input(e)} />
                            </div>
                        </div>

                        {/* <!-- Gender --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Gender :</label>
                            <div className="col-sm-9">
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name="gender" value="male" onChange={(e) => Input(e)} />
                                    <label className="form-check-label">Male</label>
                                </div>
                                <div className="form-check form-check-inline">
                                    <input className="form-check-input" type="radio" name="gender" value="female" onChange={(e) => Input(e)} />
                                    <label className="form-check-label">Female</label>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Department --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Department :</label>
                            <div className="col-sm-9">
                                {["CSE", "IT", "ECE", "Civil", "Mech"].map((dept) => (
                                    <div className="form-check form-check-inline" key={dept}>
                                        <input className="form-check-input"
                                            type="checkbox"
                                            name="department"
                                            value={dept}
                                            onChange={(e) => Input(e)} /> <label className="form-check-label">{dept}</label>
                                    </div>

                                ))}

                            </div>
                        </div>

                        {/* <!-- Course --> */}
                        <div className="mb-3 row">
                            <label className="col-sm-3 col-form-label">Course :</label>
                            <div className="col-sm-9">
                                <select className="form-select" name="course" onChange={(e) => Input(e)}>
                                    <option selected disabled>---------------- Select Current Course's ----------------</option>
                                    <option value="B.Tech" >B.Tech</option>
                                    <option value="M.Tech">M.Tech</option>
                                    <option value="BCA">BCA</option>
                                    <option value="MCA">MCA</option>
                                    <option value="B.Sc">B.Sc</option>
                                    <option value="M.Sc">M.Sc</option>
                                </select>
                            </div>
                        </div>

                        {/* <!-- Register Button --> */}
                        <div className="text-center">
                            <button className="btn btn-primary">Register</button>
                        </div>
                        {
                            show ?
                                <p className="fw-bold fs-4">Roll No: {users.rollno}<br />
                                    First Name: {users.username}<br />
                                    Birth Date: {users.birthdate}<br />
                                    Mobile No: {users.number}<br />
                                    Email id: {users.email}<br />
                                    Gender: {users.gender}<br />
                                    Department: {users.department.join(", ")}<br />
                                    Course: {users.course}
                                </p>
                                :
                                ""
                        }

                    </form>
                </div>
            </div>

        </>
    )
}

export default Form
