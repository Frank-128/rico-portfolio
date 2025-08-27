import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div className='flex items-center justify-center '>
      <div className='flex items-center gap-24 '>
        <Link href={'https://github.com/Frank-128'}>
        <Image src={'/contact/github.png'} className='object-contain w-52 h-52' width={200} height={200} alt="github" />
        </Link>
        <Link href={'mailto:frankndagula12@gmail.com'}>
        <Image src={'/contact/gmail.png'} className='object-contain w-52 h-52' width={200} height={200} alt="github" />
        </Link>
        <Link href={'https://linkedin/in/frank-ndagula'}>
        <Image src={'/contact/linkedin.png'} className='object-contain w-52 h-52' width={200} height={200} alt="github" />
        </Link>
      </div>

    </div>
  )
}

export default page
