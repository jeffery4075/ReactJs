import { Component } from "react";
import "./StudentProfile.css";

class StudentProfile extends Component {

    constructor(props) {
        super(props);
        this.state = {
            name: "Jeffery",
            course: "MERN Stack",
            isEnrolled: true
        }
    }
    componentDidMount() {
        console.log("Student Profile component is mounted");
    }

    componentDidUpdate() {
        console.log("Student Profile component is updated");

        console.log("Student Name:", this.state.name);
        console.log("Course Name:", this.state.course);
        console.log("Enrollment Status:", this.state.isEnrolled);
    }
    render() {
        return (
            <>
                <div className="student-profile">
                    <h1>Student Profile</h1>
                    <p>Student Name: {this.state.name}</p>
                    <p>Course Name: {this.state.course}</p>
                    <p>Enrollment Status: {this.state.isEnrolled ? "Enrolled" : "Not Enrolled"}</p>

                    <button onClick={() => {
                        const newName = prompt("Enter the new studnet name");
                        this.setState({ name: newName });
                    }}>
                        Edit Name</button>

                    <button onClick={() => {
                        this.setState({ course: "Python" })
                    }}>
                        Change Course</button>

                    <button onClick={() => {
                        if (this.state.isEnrolled === true) {
                            this.setState({ isEnrolled: false })
                        }
                        else {
                            this.setState({ isEnrolled: true });
                        }
                    }}>
                        Toggle Enrollment
                    </button>
                </div>
            </>
        )
    }
}

export default StudentProfile;