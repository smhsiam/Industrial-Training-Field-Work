function StudentCard({student}) {
    return (
        <div className='p-4 border w-fit mx-auto'>
            <h1>The student name is: {student.name}</h1>
            <h1>ID: {student.id}</h1>
            <h1>Department: {student.department}</h1>
            <h1>Section: {student.section}</h1>
        </div>
    )
}

export default StudentCard