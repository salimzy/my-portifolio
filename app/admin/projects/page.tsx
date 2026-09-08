
// import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react'
import Sidebar from '../_components/sidebar'

export default async function Page() {
type Projects = {
  id: string
  title  :     String
  slug    :    String  
  
  createdAt: string
}
const res = await fetch("/api/projects")
const data: Projects[] = await res.json()

  return (
   
    <div className="flex flex-row ">
    <Sidebar/>
    <div className="">
      <h2></h2>
      <table className=''>
      <thead>
<th>id</th>
<th>title</th>
<th>tags</th>
<th>actions</th>
      </thead>

      <tbody>

 {data.map((c)=>(
  <tbody>
  <td>{c.id}</td>
  <td>{c.title}</td>
  <td><button >edit</button></td>
  <td><button >delete</button></td>
  </tbody>
 ))

}
  

      </tbody>
    </table>
    </div>
    
    </div>
  )
}
