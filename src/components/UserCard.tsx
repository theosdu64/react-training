type Props = {name : string, age: number, isOnline: boolean}

const UserCard = ({name, age, isOnline}: Props) => {
  return (
        <div>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p style={{color : isOnline ? "green" : "red" }} >Status: {isOnline ? 'Online' : 'Offline'}</p>
        </div>
  )
}

export default UserCard