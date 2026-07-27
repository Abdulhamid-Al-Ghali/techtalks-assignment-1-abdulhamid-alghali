import React from 'react'
import {communities} from '@/data/communities'
import CommunityCard from '@/components/CommunityCard'
function Communitypage() {
  return (
    <main>
      <h1>Community Page</h1>
      <p> Our Communities.</p>
    
{communities.map((community) => (
  <CommunityCard
    slug={community.slug}
    key={community.id}
    name={community.name}
    description={community.description}
  />
))}
</main>
  )
}

export default Communitypage