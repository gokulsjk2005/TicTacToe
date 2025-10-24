import { useRef, useState } from 'react';
import game from './Assets/game.png'
import play from './Assets/play-button.png'
import circle from './Assets/o.jpg'
import cross from './Assets/x.png'

//an array for accessing all boxes
let data = ["","","","","","","","",""];

const Component1 = () => {

  //useState for applying toggle effect by checking whether the count is odd or even
  let [count,setCount] = useState(0);

  //setLock for stopping the toggle effect
  let [lock,setLock]=useState(false);

  //useRef for landingPage
  let landingPage = useRef();

  //useRef for gamePage
  let gamePage = useRef();

  //useRef for congratulation message
  let congratsRef = useRef(null);

  //useRef for each column
  let col1 = useRef(null);
  let col2 = useRef(null);
  let col3 = useRef(null);
  let col4 = useRef(null);
  let col5 = useRef(null);
  let col6 = useRef(null);
  let col7 = useRef(null);
  let col8 = useRef(null);
  let col9 = useRef(null);

  //assigning all useRef in an array
  let colArray = [col1,col2,col3,col4,col5,col6,col7,col8,col9];

  //function for switching landingPage to gamePage
  const viewGame = () => {
    landingPage.current.style.display='none';
    gamePage.current.style.display='flex';
  }

  //function for displaying xox image
  const Toggle = (e,num) => {

    //if the lock is on then no toggle
    if(lock===true){
      return 0;
    }

    //display images by checking the count is odd or even, assign x o value for the box and increment the count by one 
    else if(count%2===0 && data[num]===""){
      e.target.innerHTML = `<img src='${cross}' id='x'/>`;
      data[num]='x';
      setCount(++count);
    }
    else if(count%2!==0 && data[num]===""){
      e.target.innerHTML = `<img src='${circle}' id='o'/>`;
      data[num]='o';
      setCount(++count);
    }

    //calling the checkWinner function after each toggle
    checkWinner();

  }

  //function for checking the winner
  const checkWinner = () => {

    //conditions for checking the winner and return the data of the box
    if(data[0]===data[1] && data[1]===data[2] && data[2]!=""){
      won(data[2]);
    }
    else if(data[3]===data[4] && data[4]===data[5] && data[5]!=""){
      won(data[5]);
    }
    else if(data[6]===data[7] && data[7]===data[8] && data[8]!=""){
      won(data[8]);
    }
    else if(data[0]===data[3] && data[3]===data[6] && data[6]!=""){
      won(data[6]);
    }
    else if(data[1]===data[4] && data[4]===data[7] && data[7]!=""){
      won(data[7]);
    }
    else if(data[2]===data[5] && data[5]===data[8] && data[8]!=""){
      won(data[8]);
    }
    else if(data[0]===data[4] && data[4]===data[8] && data[8]!=""){
      won(data[8]);
    }
    else if(data[2]===data[4] && data[4]===data[6] && data[6]!=""){
      won(data[6]);
    }

    //Condition for checking if the match is tie
    else if(data[0]!=="" && data[1]!=="" && data[2]!==""&& data[3]!=="" && data[4]!=="" && data[5]!==""&& data[6]!=="" && data[7]!==""&& data[8]!==""){
      won('tie')
    }

  }

  //function for displaying winner text
  const won = (winner) => {

    //setting lock to true so toggle will not work
    setLock(true);

    //tie message
    if(winner==='tie'){
      congratsRef.current.innerHTML = `It's a Tie`;
    }

    //winner x message
    else if(winner==='x'){
      congratsRef.current.innerHTML = `WINNER : <img src='${cross}' id='xWin'/>`;
    }

    //winner o message
    else{
      congratsRef.current.innerHTML = `WINNER : <img src='${circle}' id='oWin'/>`;
    }

  }

  //function to reset the game
  const reset = () => {
    
    //setlock again to false
    setLock(false);

    //withdraw congrats message
    congratsRef.current.innerHTML = '';

    //clear useRef array value 
    colArray.map((e)=>{
      e.current.innerHTML = '';
    })

    //clear data of boxes
    data[0] = "";
    data[1] = "";
    data[2] = "";
    data[3] = "";
    data[4] = "";
    data[5] = "";
    data[6] = "";
    data[7] = "";
    data[8] = "";

  }

  return (

    //html code of UI

    <div className="container">

      {/* landingPage */}
      <div className="landingPage" ref={landingPage}>
        <div className="h1">
          <h1>Tic Tac Toe</h1>
        </div>
        <div className="gameImage">
          <img src={game} id='image1'/>
        </div>
        <div className="gameBtn">
          <button id='start' onClick={()=>{viewGame()}}>Start <img src={play} id='playBtn' /></button>
        </div>
      </div>

      {/* gamePage */}
      <div className="gamePage" ref={gamePage}>
        <h1>Tic Tac Toe</h1>
        <div className='congrat'>
          <h2 id='congrats' ref={congratsRef}></h2>
        </div>
        
        {/* boxes */}
        <div className="game">
          
          {/* calls toggle function with index */}
          <div className="column" ref={col1} onClick={(e)=>{Toggle(e,0)}}></div>
          <div className="column" ref={col2} onClick={(e)=>{Toggle(e,1)}}></div>
          <div className="column" ref={col3} onClick={(e)=>{Toggle(e,2)}}></div>
          <div className="column" ref={col4} onClick={(e)=>{Toggle(e,3)}}></div>
          <div className="column" ref={col5} onClick={(e)=>{Toggle(e,4)}}></div>
          <div className="column" ref={col6} onClick={(e)=>{Toggle(e,5)}}></div>
          <div className="column" ref={col7} onClick={(e)=>{Toggle(e,6)}}></div>
          <div className="column" ref={col8} onClick={(e)=>{Toggle(e,7)}}></div>
          <div className="column" ref={col9} onClick={(e)=>{Toggle(e,8)}}></div>
        
        </div>

        {/* reset button */}
        <button className="reset" onClick={()=>reset()}>Reset</button>

      </div>
    </div>
  )
}

export default Component1