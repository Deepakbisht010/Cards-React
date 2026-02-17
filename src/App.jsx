import React from 'react'
import Cards from './components/Cards'
import './App.css'



const App = () => {
  return (
    <div className='mainX'>
    <Cards name="Amazon" work="Senior UI/UX Designer" fees="120$/Hr" location="Mumbai,india"  days="5 days ago" src='./images/Amazon.jpg'/>

    <Cards name="airbnb" work="Junior UI/UX Designer" fees="100$/Hr" location="Delhi, india"  days="3 days ago" src="./images/airbnb.jpg"/>

    <Cards name="Apple" work="Senior Graphic Designer" fees="$90/Hr" location="Mumbai,india"  days="7 days ago" src="./images/apple.jpg"/>


    <Cards name="Dribble" work="Senior Motion Designer" fees="85$/Hr" location="Chennai,india"  days="7 days ago" src="./images/Dribble.jpg"/>

    <Cards name="Figma" work="Junior Animation Designer" fees="200$/Hr" location="KolKata,india"  days="5 days ago" src="./images/figma.jpg"/>

    <Cards name="Google" work="Senior Graphic Designer" fees="120$/Hr" location="Mumbai,india"  days="9 days ago" src="./images/google.jpg"/>
    </div>
  )
}

export default App