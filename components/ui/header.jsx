import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
const header = () => {
  return (
    <>
    <nav className='fixed top-0 right-0 left-0 bg-background/80 backdrop-blur-xl z-20 border-b'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex items-center'>
            {/*logo*/}
          <Link href={'/'} className='flex items-center justify-between'>
          <Image src="/arrow.png" alt="logo" width={500} height={500} className='h-20 w-auto -mt-4 -mb-6' priority/>
          {/* probadge */}
          </Link>

            {/*search and location- desktop only*/}

            {/*right side actions*/}
        </div>
        {/*mobile search and location*/}
    </nav>
        {/*Modals*/}
    </>
  )
}

export default header