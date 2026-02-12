import React from 'react';
import UserInfo from './components/UserInfo';
import Badge from './components/Badge';
import SkillsList from './components/SkillsList';
import CourseCard from './components/CourseCard';


function App() {
  return (
    <div className="App">
      <UserInfo name='Mouhamadoul' age={100}/>
      <Badge label="Premium" color="blue"/>
      <SkillsList skills={["React", "TypeScript", "Node.js"]} />
      <CourseCard title="Introduction à React" teacher="Amine" credits={30} />
    </div>
  );
}

export default App;