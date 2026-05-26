import {useState, useMemo, useCallback} from 'react';
import TaskList from './TaskList';

export default function App(){
  const [tasks, setTasks] = useState([
    'React',
    'TS',
    'useMemo'
  ]);

  const [input, setInput] = useState('');
  const [search, setSearch] = useState('')

  const addTask = useCallback(() => {
    if(input === '') return;

    setTasks([...tasks, input]);
    setInput('');
  },[input,tasks]);

  const filteredTasks = useMemo(() => {
    console.log('Фільтрація списку...');
    return tasks.filter((task) => task.toLowerCase().includes(search.toLowerCase())
  );
  },[tasks, search]);

  return(
    <div>
      <h1>ToDo</h1>git commit -m "React memoization project"

      <input 
      placeholder='Нова задача'
      value={input}
      onChange={(e) => setInput(e.target.value)}
      />


      <button onClick={addTask}>Додати</button>

      <input
       placeholder='Пошук'
       value={search}
       onChange={(e) => setSearch(e.target.value)}
      />

      <TaskList tasks ={filteredTasks} />

    </div>

  )
}