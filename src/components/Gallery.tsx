import { imageGallery } from '@/data/imageGallery'
import React from 'react'
import Image from 'next/image';

const Gallery: React.FC = () => {
    return (
        <div className='grid gap-14 max-w-lg w-full mx-auto lg:gap-8 lg:grid-cols-4 lg:max-w-full'>
            {imageGallery.map((image, index) => (
                <div key={index} className='text-center'>
                    <Image
                        src={image.src}
                        alt={image.alt}
                        width={600}
                        height={400}
                        className='w-full h-auto rounded-lg shadow-md mb-4' />
                    <p className='text-foreground-accent text-sm'>{image.caption}</p>
                </div>
            ))}
        </div>
    )
}

export default Gallery