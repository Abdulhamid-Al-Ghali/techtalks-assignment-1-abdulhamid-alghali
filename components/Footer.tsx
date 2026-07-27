import React from 'react'

function Footer() {
  return (
    <footer className="bg-green-500 p-4 text-white">
      <div className="container mx-auto text-center">
        &copy; {new Date().getFullYear()} My Website. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer