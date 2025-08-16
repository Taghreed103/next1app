import React from 'react'
import Link from 'next/link'
export default function layout({children}) {
  return (


<>

<Link   href="/gallery/web">Web</Link>
<Link   href="/gallery/mobile">mobile</Link>
<div>nav........</div>

{children}

<div>footer...... </div>
</>
  
  )
}
