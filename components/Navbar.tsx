import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <nav className="bg-green-500 p-4 text-white">
      <ul className="flex space-x-4">
        <li> <Link href="/">Home</Link> </li>
        <li> <Link href="/about">About</Link> </li>
        <li> <Link href="/developers">Developers</Link> </li>
        <li> <Link href="/topics">Topics</Link></li>
        <li> <Link href="/communities">Communities</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar