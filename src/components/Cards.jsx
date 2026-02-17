import React from 'react'

const Cards = (props) => {
  return (
    <>
    <div className="main">
        <div className="top">
            <img src={props.src}></img>
            <button id='save'>Save <i className="ri-bookmark-line"></i></button>
        </div>
        <div className="center">
            <h3>{props.name}</h3><p>{props.days}</p>
            <h2>{props.work}</h2>
            <button> Part Time </button> <span><button> Senior Level </button></span>
        </div>
        <div className="bottom">
            <div className="left">
                <div className="text">
              <h3>{props.fees}</h3><br />
                <h5>{props.location}</h5>
                </div>
                <button>Apply Now</button>
                </div>
        </div>
    </div>
    </>
  )
}

export default Cards