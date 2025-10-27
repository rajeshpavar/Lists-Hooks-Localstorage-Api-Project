import React from 'react'

function Fruits() {
    const items = [
  { label: 'Strawberry', shade: '#FC5A8D' },
  { label: 'Pineapple', shade: '#FCDC58' },
  { label: 'Blueberry', shade: '#4F86F7' },
  { label: 'Kiwi', shade: '#A8E6CF' },
  { label: 'Peach', shade: '#FFDAB9' }
];

  return (
    <>
        <ul>
      {items.map((item, index) => (
        <li
          key={index}
          className="colorful-list-item"
          style={{ color: item.shade }}
        >
          {item.label}
        </li>
      ))}
    </ul>

    </>
  )
}

export default Fruits