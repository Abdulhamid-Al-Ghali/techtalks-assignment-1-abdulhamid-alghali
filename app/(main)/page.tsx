import React from 'react'
import {developers} from '@/data/developers'
import DeveloperCard from '@/components/DeveloperCard'
function DeveloperPostsPage() {
  return (
    <main>
      <h1>Developer Page</h1>
      <p>Our Developers.</p>
    
{developers.map((developer) => (
  <DeveloperCard
    key={developer.username}
    username={developer.username}
    name={developer.name}
    role={developer.role}
  />
))}
</main>
  )
}

export default DeveloperPostsPage