
// import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react'
import Sidebar from '../_components/sidebar'

export default async function Page() {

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

      </tbody>
    </table>
    </div>
    
    </div>
  )
}
