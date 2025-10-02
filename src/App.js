import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import { asyncIncrementCreator, asyncDecrementCreator } from './store/countReducer';
import { fetchUsers } from './store/userReducer';

function App() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.count.count)
  const users = useSelector(state => state.user.users)

  return (
    <div className='app'>
      <div className='main'>
        <span style={{fontSize: '5rem'}}>{count}</span>
        <button className='myBtn' onClick={() => dispatch(asyncIncrementCreator())}>Increment</button>
        <button className='myBtn' onClick={() => dispatch(asyncDecrementCreator())}>Decrement</button>
        <button className='myBtn' onClick={() => dispatch(fetchUsers())}>Add many customers</button>
      </div>
      {users?.length > 0
        ? 
          <div>
            {users.map(user => {
              return (
                <div style={{fontSize: '2rem', border: '1px solid black', padding: '10px', marginTop: '5px'}}>
                  {user.name}
                </div>
              )
            })}
          </div>
        : 
          <span className='main' style={{fontSize: '2rem', marginTop: '15px'}}>
            User does not exist
          </span>
      }
    </div>
  );
}

export default App;
