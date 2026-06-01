import React from 'react'
import { Link } from 'react-router-dom'

function SidebarItem({ href, children }) {
  return (
    <Link 
      to={href}
      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 rounded-md">
      {children}
    </Link>
  )
}

export default SidebarItem