import './App.css';
import First from './classComponents/First';
import cat from './cat.png';
import dog from './dog.jpg';
import donkey from './donkey.png';



const student = [{
  name: "Dhyey",
  age: 18,
  branch: "IT",
  marks:19,
  img: cat
}, {
  name: "Rudra",
  age: 18,
  branch: "EC",
  marks:10,
  img: donkey
}, {
  name: "Krushan",
  age: 18,
  branch: "Chemical",
  marks:30,
  img: dog
},{
  name: "Dhyey",
  age: 18,
  branch: "IT",
  marks:19,
  img: cat
}, {
  name: "Rudra",
  age: 18,
  branch: "EC",
  marks:10,
  img: donkey
}, {
  name: "Krushan",
  age: 18,
  branch: "Chemical",
  marks:30,
  img: dog
},{
  name: "Dhyey",
  age: 18,
  branch: "IT",
  marks:19,
  img: cat
}, {
  name: "Rudra",
  age: 18,
  branch: "EC",
  marks:10,
  img: donkey
}, {
  name: "Krushan",
  age: 18,
  branch: "Chemical",
  marks:30,
  img: dog
},{
  name: "Dhyey",
  age: 18,
  branch: "IT",
  marks:19,
  img: cat
}, {
  name: "Rudra",
  age: 18,
  branch: "EC",
  marks:10,
  img: donkey
}, {
  name: "Krushan",
  age: 18,
  branch: "Chemical",
  marks:30,
  img: dog
},{
  name: "Dhyey",
  age: 18,
  branch: "IT",
  marks:19,
  img: cat
}, {
  name: "Rudra",
  age: 18,
  branch: "EC",
  marks:10,
  img: donkey
}, {
  name: "Krushan",
  age: 18,
  branch: "Chemical",
  marks:30,
  img: dog
}];

function App() {
  return (
    <div className="App">
      

      {
        student.map((students) => (
          <First name={students.name}
            age={students.age}
            branch={students.branch}
            marks={students.marks}
            img={students.img} />
        ))
      }

    </div>
  );
}

export default App;
