import React from 'react'

function UserList() {
    const students = [
  { id: 1, fullName: 'Riya', themeColor: '#FF6F61' },
  { id: 2, fullName: 'Aarav', themeColor: '#6A89CC' },
  { id: 3, fullName: 'Meera', themeColor: '#F8C471' },
  { id: 4, fullName: 'Kabir', themeColor: '#58D68D' }
];

  return (
    <>
       <ul>
      {students.map(student => (
        <li
          key={student.id}
          className="colorful-list-item"
          style={{ color: student.themeColor }}
        >
          {student.fullName}
        </li>
      ))}
    </ul>

    </>
  )
}

export default UserList