import React from 'react'
import { Link } from 'react-router-dom';
import {arrow} from '../assets/icons';
const InfoBox = ({text, link, btnText}) => (
    <div className='info-box'>
        <p className='font-medium sm:text-xl text-center'>{text}</p>
        <Link to={link} className='neo-brutalism-white neo-btn'>
            {btnText}
            <img src={arrow} />
        </Link>
    </div>
)
const renderContent = {
    1: (
        <h1 className='sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5'>Hi! I am <span className='font-semibold'>Shivansh</span>👋
        <br />A Software Engineer from India
        </h1>

    ),
    2: (
        <InfoBox text="Currently a 3rd Year Student pursuing my degree in Computer Engineering and learing new technologies." link="/about" btnText="Learn More" />

    ),
    3: (
        <InfoBox text="Passionate about AI, software engineering, and building products that create meaningful impact. Explore my work." link="/projects" btnText="View Projects" />

    ),
    4: (
        <InfoBox text="Need a project done or looking for a dev? I'm just a few keystrokes away!" link="/contact" btnText="Let's Talk" />

    ),
}

const HomeInfo = ({currentStage}) => {
  return renderContent[currentStage] || null;

}

export default HomeInfo
