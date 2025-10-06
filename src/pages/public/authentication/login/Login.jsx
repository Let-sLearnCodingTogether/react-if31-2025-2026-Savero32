export default function Login() {
    return <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div className="hidden bg-image p-5 md:block">
            <div className="flex flex-col h-full justify-between">
                <div className="flex items-center space-x-3">
                    <div className="font-semibold text-2xl text-white tracking-tight">
                        Kunang-Kunang
                    </div>
                </div>
            </div>
            <div className="font-semibold text-center text-white">
                &copy; 2025 Kunang-Kunang : Class IF31 Project
            </div>
            Left
        </div>
        <div className="flex items-center justify-center">
            Right
        </div>
    </div>
    
}
