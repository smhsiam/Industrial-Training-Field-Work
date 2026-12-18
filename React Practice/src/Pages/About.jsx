import { useState } from 'react';
import Footer from '../components/Footer'
import Header from '../components/Header'

function About() {
    const [show, setShow] = useState(false)
    // let show = false
    console.log(show);
    
    // const name = "John Cena"

    const student = {
        name: "Student A",
        id: 5646,
        department: "CSE",
        section: "7B"
    }

    const students = [
        {
            name: "Student A",
            id: 5646,
            department: "CSE",
            section: "7B"
        },
        {
            name: "Student B",
            id: 767,
            department: "EEE",
            section: "7A"
        },
        {
            name: "Student C",
            id: 98,
            department: "EEE",
            section: "7A"
        }
    ]

    return (
        <>
            <Header />

            {/* show single student info from object */}
            <div className='p-4 border w-fit mx-auto my-5'>
                <h1>The student name is: {student.name}</h1>
                <h1>ID: </h1>
                <h1>Department: </h1>
                <h1>Section: </h1>
            </div>
            <div className="my-5 flex justify-center">
                <button onClick={()=>setShow(true)} className='px-2 py-1 border bg-amber-600 text-white rounded-md cursor-pointer'>Show All Students</button>
                <button onClick={()=>setShow(false)} className='px-2 py-1 border bg-amber-600 text-white rounded-md cursor-pointer'>Hide All Students</button>
            </div>
            <hr />
            {/* show multiple student info from array of object */}
            {
                show === true &&(
                    <div className='grid grid-cols-3 gap-5 px-10 my-5'>
                        {
                            students.map((student, index) => (
                                <div key={index} className='p-4 border w-fit mx-auto'>
                                    <h1>The student name is: {student.name}</h1>
                                    <h1>ID: {student.id}</h1>
                                    <h1>Department: {student.department}</h1>
                                    <h1>Section: {student.section}</h1>
                                </div>
                            ))
                        }

                    </div>
                ) 
            }
            <h1 className="text-green-600 ">This is home page</h1>

            <Footer />
        </>
    )
}

export default About