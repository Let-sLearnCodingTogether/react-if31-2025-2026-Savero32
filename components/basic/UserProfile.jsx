export default function UserProfile({
    avatar = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZOMN__oIEb16p2V31qP0Ru5TXOQixqNHpCw&s", 
    username ="Bahlil", 
    email = "bahlilbahlul@gmail.com"
    }) {
    return <div className="flex items-center space-x-3">
        <div>
        <img src={avatar} className="rounded-full size-10"  alt={username}/>
        </div>
        <div>
            <div className="font-bold capitalize">{username}</div>
            <div className="text-xs italic">{email}</div>
            <div></div>
        </div>
    </div>
}


