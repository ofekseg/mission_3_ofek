
import { InputLabel, MenuItem, Select, type SelectChangeEvent } from '@mui/material'
import './App.css'
import getDevelopmentsGroups from './content/getAllDevelopmentGroups'
import  { useEffect, useState } from 'react';
import AlertDialog from './components/dialog';


function App() {
  const [DevelopmentsGroups, setDevelopmentsGroups] = useState<any[]>([]);
  const [IDGroup, setIDGroup] =useState<number>(0);


  const handleChange = (event: SelectChangeEvent) => {
    setIDGroup(event.target.value as any);
  };



  useEffect(() => {
    async function fetchDevelopmentsGroups() {
      try {
        const res = await getDevelopmentsGroups()
        setDevelopmentsGroups(res);
        console.log(res)
      } catch (error) {
        console.error("Error fetching Developments Groups", error);
      }
    }

    fetchDevelopmentsGroups();
  }, []);

  return (

    <>
      <h1>Meeting Page</h1>
      <div>
        <InputLabel id="demo-simple-select-label">Developments Groups</InputLabel>
        <Select labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={IDGroup}
          label="Developments Groups"
          onChange={() => { handleChange }}>
          {DevelopmentsGroups.map((e) => (
            <><MenuItem value={e.id}>
              {e.name}
            </MenuItem></>

          ))}
        </Select>
      </div>

      <AlertDialog />
      {console.log(IDGroup)}
    </>
  )
}



export default App




