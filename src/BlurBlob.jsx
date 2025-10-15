import React from 'react'
import PropTypes from 'prop-types'

export default function BlurBlob({position, size}) {
    // destructure position and size
    const {top,left} = position
    const {width,height} = size
  return (
    <div className='absolute'
    style={{
        top:top,
        left:left,
        width:width,
        height:height,
        transform:'translate(-50% , -50%)',
    }}
    >
    <div className='w-full h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full opacity-30 blur-3xl animate-blob'>

    </div>
    </div>
  )
}

//define prop types
BlurBlob.propTypes = {
    position:PropTypes.shape({
        top:PropTypes.string,
        left:PropTypes.string,
    }),
    size:PropTypes.shape({
        width:PropTypes.string,
        height:PropTypes.string,
    }),
}
