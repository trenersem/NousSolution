"use client";

import React from 'react'
import { Spotlight } from './ui/Spotlight'
import { TextGenerateEffect } from './ui/TextGenerateEffect'
import MagicButton from './ui/MagicButton'
import { FaLocationArrow } from 'react-icons/fa6'
import { PointerHighlight } from './ui/PointerHighlight'
import { FlipWords } from './ui/FlipWords'
import Link from 'next/link'
import { HoverBorderGradient } from './ui/HoverBorderGradient'
import { TextHoverEffect } from './ui/TextHoverEffect'
import Image from 'next/image'
import { motion } from "motion/react";

const Hero = () => {

const words = ["Fix", "Build", "Improve"];

  return (
    <div className='pb-20 pt-36'>
        <div>
            <Spotlight className='-top-40 -left-10 md:-left-32 md-top-20 h-screen' fill='white'/>
            <Spotlight className='top-10 left-full h-[80vh] w-[50vw]' fill='purple'/>
            <Spotlight className='top-28 left-80 h-[80vh] w-[50vw]' fill='blue'/>
        </div>
        
         <div className="h-screen w-full dark:bg-black-100 bg-white  dark:bg-grid-white/[0.03] bg-grid-black/[0.2]  flex items-center justify-center absolute top-0 left-0">
            <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
         </div>

         <div className='flex justify-center relative my-20 z-10'>
            <div className='w-full max-w-[95vw] flex flex-col items-center justify-center'>
                <h2 className='w-full uppercase tracking-widest text-xs text-left text-gray-600'>
                    We<FlipWords words={words} />
                    <br/>
                     Your home
                </h2>
                <TextGenerateEffect
                    className='w-full text-left text-[40px] md:text-5xl lg:text-6xl'
                    words='Nous Solutions'
                />

                <p
                    className='w-full text-left text-gray-600 mb-4 text-sm md:text-lg lg:text-2xl'
                >
                     Repairs, maintenance, and home improvements — done right, done fast.
                    {/* <PointerHighlight> */}
                        {/* <span>collaborate</span> */}
                    {/* </PointerHighlight> */}
                </p>

                <div
                 className='w-full flex justify-enditems-center gap-4'
                >
                    {/* <Link
                        href='/about'
                    >
                        <MagicButton 
                            title='About us'
                            icon={<FaLocationArrow />}
                            position='righ'
                            className='md:w-auto md:mt-0 w-[150px] mt-0  h-[2.5rem]'
                        />
                    </Link> */}
                    <Link
                        href='/about'
                    >
                        <motion.div
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            transition={{
                                duration: 0.3,
                                delay: 1,
                            }}
                            className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
                            >
                            <button className="w-60 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
                                About us
                            </button>
                            <button className="w-60 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
                                Contact
                            </button>
                         </motion.div>
                        {/* <MagicButton 
                            title='Get a Free Quote'
                            icon={<FaLocationArrow />}
                            position='righ'
                            className='md:w-auto md:mt-0 w-[150px] mt-0  h-[2.5rem]'
                        /> */}
                    </Link>
                </div>

            </div>

         </div>
        
        <div
            className='absolute top-[-4.5rem] right-[10%]'
        >
            <Image
                src='/volo-1.png'
                alt='volo'
                width={300}
                height={300}
                className='rounded-xl'
            />
        </div>

    </div>
  )
}

export default Hero
