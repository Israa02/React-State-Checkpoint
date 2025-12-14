import React from "react"
import { useState } from "react";

function App() {
  const [person, setPerson] = useState({
    fullName: "Yahyaoui israa",
    bio: "Software Developer from Tunisia and digital marketer",
    imgSrc: "https://img.freepik.com/free-vector/smiling-young-girl-vector-portrait_1308-166167.jpg?t=st=1760781556~exp=1760785156~hmac=92e330a6738c13e31fe926525ecfde99601ca621f9a77c5180314a81a6e78cac&w=740",
    profession: "Engineering student",
  });
  const [show, setShow] = useState(true);
  const [mountedTime, setMountedTime] = useState(0);
  const [num, setNum] = useState(80);


  const toggleShow = () => {
    setShow(!show);
  };

  const plusNumber =() => {
    setNum ((prev) => prev + 1 );
  }
  const minusNumber =() => {
    setNum (num - 1);

  }

  const updateNum =(value) => {
    if (value === '+') {plusNumber() ;}
    else {minusNumber() ;}
  }


  return (
    <div>
      <button onClick={toggleShow}>click me</button>
      <br />
      <button onClick={() => updateNum('+')}>  +  </button>
      <h2>{num}</h2>
      <button onClick={updateNum}>  -  </button>

      {show && (
        <div>
          <img src={person.imgSrc} alt="Profile" />
          <h2>{person.fullName}</h2>
          <p>{person.bio}</p>
          <h3>{person.profession}</h3>
        </div>
      )}

      <h3>Component mounted: {mountedTime} </h3>
    </div>
  );
}

export default App;

// import React from "react";

// class App extends React.Component {
//   state = {
//   Person :  { 
//     fullName:"Yahyaoui israa",
//     bio:"Software Developer from Tunisia and digital marketer ", 
//     imgSrc:"https://img.freepik.com/free-vector/smiling-young-girl-vector-portrait_1308-166167.jpg?t=st=1760781556~exp=1760785156~hmac=92e330a6738c13e31fe926525ecfde99601ca621f9a77c5180314a81a6e78cac&w=740", 
//     profession :"Engineering student",
//   },
//   show: true,
//  mountedTime : 0,
//   };
//     toggleShow =() => {this.setState({ show: !this.state.show });};

//   componentDidMount() {
//     this.interval = setInterval(() => {
//       this.setState((prevState) => ({
//         mountedTime: prevState.mountedTime + 1,
//       }));
//     }, 1000);
//   }
//     componentWillUnmount(){
//     clearInterval(this.interval);
//   }
//   render() {
//     return (
//   <div>
//         <button onClick={this.toggleShow}> click me </button>
//         {this.state.show && (
//           <div>
//             <img src={this.state.Person.imgSrc} alt="Profile" />
//             <h2>{this.state.Person.fullName}</h2>
//             <p>{this.state.Person.bio}</p>
//             <h3>{this.state.Person.profession}</h3>
//           </div>
//         )}
//         <h3> Component mounted :{this.state.mountedTime} </h3>
//       </div>
//     );
//   }
// }

// export default App;