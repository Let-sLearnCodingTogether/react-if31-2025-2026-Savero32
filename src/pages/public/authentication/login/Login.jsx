// import Logo from "../../../../../components/logo/logo"
// import Input from "../../../../../components/ui/input"

// export default function Login() {
//     return <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
//         <div className="hidden bg-image p-5 md:block">
//             <div className="flex flex-col h-full justify-between">
//                 <div className="flex items-center space-x-3">
//                     <div className="font-semibold text-2xl text-white tracking-tight">
//                         Kunang-Kunang
//                     </div>
//                 </div>
//             </div>
//             <div className="font-semibold text-center text-white">
//                 &copy; 2025 Kunang-Kunang : Class IF31 Project
//             </div>
//             Left
//         </div>
//         <div className="flex items-center justify-center">
//             <form className="w-full space-y-3">
//                 <div className="space-y-2">
//                     <label htmlFor="email"
//                     className="font-semibold">Email</label>
//                     <Input type="email" placeholder="Email address"/>
//                 </div>
//                 <div className="space-y-2">
//                     <label htmlFor="password"
//                     className="font-semibold">Password</label>
//                     <Input type="password" placeholder="Password"/>
//                 </div>
//                 <button type="submit" className="bg-blue-500 text-white-200 p-3">Login</button>
//             </form>
//         </div>
//     </div>
    
// }


import { useState } from "react"
import Input from "../../../../../components/ui/input"
import http from "../../../../api/apiClient"

export default function login() {
    const [form, setForm] = useState({
        email : "",
        password : ""
    })
    const [spots,setSpots] = useState([])

    const handleFormChange = (event) => {
        const {name, value} = event.target

        setForm({
            ...form,
            [name] : value
        })
    }

    const handleLogin = async (event) => {
        event.preventDefault()

        const response = await http.post("/login", form)

        console.log(response);
        if(response.status == 200) {
            sessionStorage.setItem
            ("token-bebas", response.data.data.token)

            fetchSpots()
        }
    }

    const fetchSpots = async () => {
        const response = await http.get('/spot')
        console.log(response.data.data.data);

        setSpots(response.data.data.data)
    }

    return <div>
    <form onSubmit={handleLogin}>
        {JSON.stringify(form)}
        <Input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="Email"/>
        <Input type="password" name="password" value={form.password} onChange={handleFormChange} placeholder="Password"/>
        <button type="submit"> Login </button>
    </form>
</div>
}