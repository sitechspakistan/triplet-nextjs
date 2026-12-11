import React from 'react'
import { NO_INDEX } from '@/lib/seo'

export const metadata = { title: 'Thank You | Creative Triplet', robots: NO_INDEX }

function page() {
    return (
        <div>
            <div className='container text-center pt-5 pb-5'>
                <div className='row justify-content-center'>
                    <div className='col-lg-6'>
                        <div className='success-msg'>
                            <h1> Awesome! We’ve Got It.</h1>
                            <p>Thank you for taking the time to share your project brief with us.</p>
                            <a className='req-quote' href='/work'>See our work</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page
