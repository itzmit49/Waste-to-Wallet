import React from 'react'
import { Button } from '@/components/ui/button'
import { Leaf } from 'lucide-react'

const Header = () => {
  return (
    <div>
       <div className=' flex items-center justify-between shadow-sm w-screen h-18'>
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center ml-55">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
       
      
        
        <h2 className='  mr-235 text-2xl font-bold'>Waste to Wallet</h2>

       <div className='mr-10'>
         <Button size={'lg'}>Login</Button>
       </div>

       </div>
      
    </div>
  )
}

export default Header
